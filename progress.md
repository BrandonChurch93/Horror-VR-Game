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

## R806

Dec 28 · The office mugs after a Listener catch

MEASURED: In the [controller replay](tools/mug-relay.mjs), changing flashlight hands on the night report also moved the stack to the other glove, even though that grip was open. Opening both grips left the mugs attached. This is a drawing error on the report, not a second pickup. The ended night correctly retained the last inventory. Starting a new night restored the mugs to the shelf.

The [drawing trial](tools/mug-return.mjs) restores only the carried model to its starting point at the report, clears the drawn grip and uses the fingers' current inputs. The game files are untouched. The trial checks the frozen game and inventory, ending poses, controller assignments, saved setting and the next visit to the shelf against the same input packets in the game. Broken mugs must stay broken through the report.

### Reproduction

Use the repository root, one command at a time. Each relay invocation covers all four cases: no extra button press or two Y/B presses during play, crossed with choosing the same flashlight hand or changing it in Settings. The first argument is the initial working hand, not the flashlight hand. These are virtual controllers and model transforms; they do not measure browser pixels, headset speed or comfort.

```sh
for hand in left right; do
  for route in keep short cast; do
    node --max-old-space-size=3900 tools/mug-relay.mjs "$hand" "$route" || exit 1
  done
done
node --max-old-space-size=3900 tools/mug-return.mjs left keep:both
node --max-old-space-size=3900 tools/mug-return.mjs right keep:both
```

MEASURED: 24 distinct game cases. Seed 19, three repairs, pickup at body step 40972, sprint from 41760. Keeping the mugs ended in a Listener catch at 41896. Both throws left the hand at 41805, reached the floor at 41860 and registered the noise at 41865. The shorter throw ended in a catch at 42376; the longer one reached dawn at 43186. In each set the extra button presses left the route and outcome unchanged. Only a different flashlight choice wrote a setting, with the new hand assignment on the next sample.

MEASURED: Seed 20 started with empty hands in all 24 cases. The flashlight grip alone did not take the stack at step 210. A new squeeze of the working grip took it at 212. Letting go without a swing at 221 broke the stack on the floor at 246 and generated one landing cue at 255. The shelf did not support the released mugs. This is a separate failure from the hand swap.

### Pictures and checks

The [work-light views](tools/mug-views.mjs) use the left-hand keep:both replay. Run `node --max-old-space-size=3900 tools/mug-views.mjs write out/work/relay563` only into a new folder, or replace `write` with `check` for an existing set. The latter repeats the game and trial and compares decoded pixels, so a metadata change on sharing cannot conceal a picture change. In 1792 the trial shelf is off camera; the instance matrix, not the crop, proves the stack is back there. [Sent files and limits](kit/PROGRESS.md#latest-pictures).

MEASURED: left keep:both, 180 ending samples and 18 report samples. The game moved the stack 0.480809 m at the hand change; the trial moved it 0 m. Both grip buttons up left the game's two working-glove curls at 0.45 and 0.45, the trial's at 0 and 0. Replay digests (SHA-256):

```text
inputs     128afc830e9cb397dc5e7b64cff0cffd2ea14886742e1f9bff2a3c0b46eeccd9
first run  c694398402d85d8156b4a00ec0f8144039db23214d9865b5ce9f78216e81e23f
restart    794027c9bc6143b015df6fefb481020b58b19ecf3bf2938e246abf091bc62ed6
pair       366221c4fb1290365b2450555d61bde37c3fbc624a62cc19bdef8e4d23462a01
```

MEASURED: The right-hand keep:both comparison gave 0.250954 m of unwanted travel in the game and none in the trial. The left keep:plain control had no hand change, but the game still kept the fingers curled after release. The trial let them open. The short throw (left) and long throw (right) stayed broken through their respective reports in both versions. For those three additional controls run the same return command once per line with `left keep:plain`, `left short:both`, or `right cast:both`. The five pairs compare the ended session, the catch or dawn, settings inputs and restart, not just a still. Only the left keep:both pair was also run by both picture commands.

### Shelf contact on the next night

MEASURED: `node --max-old-space-size=3900 tools/mug-shelf.mjs` reproduced the first penetration during pickup, not release. The [observer](tools/mug-shelf.mjs) checks all 784 triangles of the intact stack at each body step from 209 to 245 and checks for the broken model at 246. It tests the interior of the 40 mm [wood top](pipeline/blender/rooms/office.py#L379), omitting a 0.01 mm boundary, and casts up from an embedded mug vertex to the actual horizontal wood mesh. The 0.90 m shelf is in the [map](data/map.json). [Hand placement](src/xr/hands.js#L242) subtracts 0.30 m from the 1.19 m grip. The [flight step](src/game/body.js#L171) only lands on the floor.

| Night 2 step | Action | Bottom relative to top (mm) | Mug triangles inside wood |
| --- | --- | ---: | ---: |
| 210 | Flashlight grip only | 0 | 0 |
| 212 | Working grip closes | −10 | 48 |
| 220 | Still held | −10 | 48 |
| 221 | Let go | −12.72 | 96 |
| 229 | Falling through | −132.62 | 253 |
| 245 | Below the shelf, not yet broken | −895.62 | 0 |

The stack intersected the top on steps 212–235 inclusive. Zero at 245 means it had passed through, not that it landed safely. Trace SHA-256 `84befab2f4e15fd6e4492f1fbe519386ba5dbd2492b9f39b0091880fd69e0618`. The drawing trial does not fix the shelf. UNKNOWN: museum-lit stereo views and physical Quest handling.

### Job 653 receipts

MEASURED: 48 serial starts from 05:55:01 through the tick ending 06:30:03 MT. Three unsuccessful drafts excluded, 45 exits zero. Lowest sampled free 2,123,416 KiB. The first 48 in-memory lines with final newlines hash to `36bfeeb4ac505b94b79b05bc8467ec9eb72f1daad3249ebf14dde32083399a5b`. Stop at twice each estimate or at the disk reserve. No new gameplay files.

- 3 min estimate per four-case replay. Right keep 132 s, left/right short 136/134 s, left/right cast 138/144 s, left keep 134 s. Earlier left keep 132 s is not an additional case.
- 2 min per pair. Left/right keep:both 72/72 s, left short:both 70 s, right cast:both 70 s, left keep:plain 68 s. Picture write and comparison 3 min each, 78/80 s. Shelf check 1 min, 36 s. Other checks 1 min each except the 2 min prior-receipt checks. [Excluded drafts](kit/PROGRESS.md#failed-qa-items).

```text
0a28224bcd4c1b392b5137a497b5969dd386ac794fbeba5478cb985c08d68b7f  tools/mug-relay.mjs
825521a503aa19e9797cba9877dfd5ea2f021669d2a252f70d4c1d21d83a3309  tools/mug-return.mjs
3f8aba469e83a988379dcaa9d5a3a3303f5698981d157890fd5f73444f0fab3a  tools/mug-views.mjs
44b0c59542e6e73e7235638b2615271ad67a971cd9a6e89a92b019ea4edf9389  tools/mug-shelf.mjs
```

R807: [Next check and safeguards](kit/PROGRESS.md#session-log).
