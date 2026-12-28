Original prompt: You may start build everything start to finish.

The live project record is in [kit/PROGRESS.md](kit/PROGRESS.md). Read its current status, instructions and session log before working. See [FLOWS.md](FLOWS.md) for player actions and checks.

[Full text through status 558](https://github.com/BrandonChurch93/Horror-VR-Game/blob/6c52505ef574a508dc106c6d741c5bda65d2ab1a/progress.md). Read the verbatim volume with `git show 6c52505ef574a508dc106c6d741c5bda65d2ab1a:progress.md` (109 lines, 23,215 bytes, Git blob `95274d58bf0c265e1ff5b439b36d2e3e5c16fbe4`, SHA-256 `e09d4747b69ad05cfd731fac88d709bd44738645bd678b08f42113a2d340f32c`). It links the earlier history. R801 stays here for the handoff.

## R801 · Dec 28, 2:36:31 AM MT · The left glove catches the other pad

MEASURED: Both hands cleared the wider office locker crank through the pull. Either hand could push out at 150 mm. The right glove cleared both pads on the way back. The left crossed the unused pad in three interpolated poses between steps 42974 and 42975. Whole frames alone missed it. These are model checks, not recorded physical tracking. The playable game is unchanged.

MEASURED: The [nine replays](tools/h22-replay.mjs) kept the escape, catch, diversion and next-night results. Pictures 1788 and 1789 compare the hardware at identical hand positions, before release, under a work light. The [build log](kit/PROGRESS.md#tool-record) has the commands and hashes. UNKNOWN: visibility in museum lighting and signed-out Quest access.

R802: Check approvals, kit, addenda, GitHub, locks, disk and receipts. Prioritise Phase 2 step 17, signed-out HTTPS play on Quest. Keep the private address separate. Move on from H22. Use the installed game's seed 19 controller route to test holding sprint, crouch or grip across dawn and a Listener catch, through the report and into Night 2. Compare with release and a fresh press at the same stick tilt. Check the start trigger, first strides, stance and pickup, keeping both hands and a neutral control. See `tools/lib/firstlight-run.mjs` and `src/xr/input.js`. Preserve all prior failures and controls. No steering, teleporting, hidden enemies, timing edits, installation without lit checks, maintenance, deployment on a wake or refused GPU retry.

## R802 · Dec 28, 3:27 AM MT · Restarting without an unwanted sprint

MEASURED: The [controller replay](tools/nightshift-replay.mjs) reproduced a sprint left over from the previous night after both dawn and a Listener catch. Letting go of the click without centering the stick was not enough. An isolated reset cut the first quarter-second from 1 m to .5 m and accepted the next click without centering. Held crouch and grip did not sneak or pick up the mugs. See [checks and hashes](kit/PROGRESS.md#tool-record). No installed game or visual change.

R803: Check approvals, kit, addenda, GitHub, locks, disk and receipts. Prioritise signed-out HTTPS Quest play (Phase 2 step 17), separate from the private preview. Test a fresh sprint click on the exact start frame versus one held through the report, then check pending snap turns at the same boundary. Keep deliberate continuous movement, menu and mid-night handoff controls, both hands, dawn and catch. No steering, timing edits, hidden enemies, teleporting, installation without lit checks, maintenance, deployment on a wake or refused GPU retry.

## R803 · Dec 28, 4:14 AM MT · Starting with the turn you chose

MEASURED: In [24 replay pairs](tools/dayshift.mjs), a queued right turn could cancel a fresh left at Start. The trial kept the 30° left turn and a fresh sprint click, not the old sprint. Both flashlight layouts, dawn and Listener catch. No game edit. [Checks and handoff](kit/PROGRESS.md#session-log).

R804: Verify remote 591 before working from local 590. Keep the disk reserve. Check signed-out Quest access, then lit restarts or tablet input at Start. No maintenance, deployment or refused GPU retry.

## R804 · Dec 28, 4:57 AM MT · Raising the tablet at the start of Night 2

MEASURED: In [18 paired controller replays](tools/dawn-pad.mjs), the game missed a new X or A press made at the same time as the start trigger. The trial took it, requested Camera 1 and reached Camera 4 after three switches. Both versions ignored a held button and took a press one step later. Both hands, dawn and Listener catch. No visual or installed change. See [replay commands](kit/PROGRESS.md#tool-record) and [failed runs](kit/PROGRESS.md#failed-qa-items).

R805: Verify local 590 against remote 592 before work. Prioritise signed-out Quest play, then lit restarts or a combined sprint, turn and tablet check. Keep the reserve, prior receipts and unmodified game. No cleanup, deployment or refused GPU retry.

## R805

Dec 28, 5:40 AM MT · Starting Night 2 while running, turning and raising the tablet

MEASURED: [Virtual controller test](tools/start-chord.mjs), not a game change. Seed 19 to 20, three repairs. Same inputs for stock and trial, both hands, after dawn (run) and a Listener catch (heard). Four cases per hand and ending, 16 pairs, 32 replays. Two saved-script repeats are not additional cases.

- Held sprint and X/A: stock ran 1 m, trial walked 0.5 m. Both turned 18° right smoothly and waited for a new press.
- Fresh sprint, snap right and X/A: both ran 1 m and turned 30° right.
- Sprint and right snap pending from the title, fresh X/A: stock ran 1 m and turned 30° right. Trial walked 0.5 m straight.
- Old right snap, stick centered, then a new left snap, sprint and X/A: both ran 1 m. Stock went straight. Trial turned 30° left.

Distances and turns cover the first 15 steps at 60 Hz. On a fresh X/A, the trial requested Cameras 1–4 at steps 1/4/6/8. Stock needed another press, then 10/13/15/17. The test checks requests, labels, tiles and eye transforms, not lit pixels. UNKNOWN: physical controls, comfort and signed-out Quest access.

Run `node --max-old-space-size=3900 tools/start-chord.mjs` with the arguments below. Script SHA-256 `e137574d0f72b98bcf3e568c387c8908c8664d94e958813464ddf111e2b70057`. MEASURED: ten exit-zero batches. Seconds and recorded suite digests follow. Only cRL and pHR hashes were independently reproduced from the saved file.

```
cRL run left held new 140 cfe13e5cf44218cabc1831708c2a779f871c175bc650126dc3e20468b080adee
cHR heard right held new 134 9026c79e59981339f393b70f9b618a37b623c21585906f7e7c1d2337bbbb6847
rp run left pending 72 8169b8338ca895f75b57effb6617d0ac3a56062dccdb3c124a442acbd8229928
ro run left opposed 74 2da608fc19c40d7bcfebef3bf538a837421b2c0f5a076005c31407e16253334b
hh heard left held 66 ccdd6d933b6558881c68d8f1df7e4a9c6cbf8b2687ffa92f85499461b236fe07
hn heard left new 70 0078b37c3af1a14da55eaa80eaac19c4977d88707916c891685487c14eef9230
cRR run right held new 144 2624f0e37fcde329e4ca86355f402365ee70e45b175b3a3237086264d7bc1e9a
pHR heard right pending opposed 130 de60eea3999fe28f53d762c7d551027e0e29392ba7d74775a8de80a20aca3b06
pHL heard left pending opposed 128 0743e472453cea3ac15fcbab8f1ed048a663ae7cdee97f41b00ad2eb5703f413
pRR run right pending opposed 136 f8cc3d6b218ea3606e72344f159fb5e03e8387f4b990c67deb3114095f4e83cc
```

MEASURED: estimates 4 min per double, 2 per single, 1 for checks; stop at twice estimate or reserve. Saved RL/HR 136/134 s, probe 6 s. Excluded primed draft 70 s and [two disk stops](kit/PROGRESS.md#failed-qa-items). The first 26 run records through tick hashed to `c7085f50de07ce2fcdc6fe1e28e5c244cef55811f87a8e08e6dce5a2a6eb6651` in memory.

R806: [Next work and safeguards](kit/PROGRESS.md#session-log).
