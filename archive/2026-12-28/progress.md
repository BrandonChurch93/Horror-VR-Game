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

## R807

Dec 28 · Can the guard put the office mugs down quietly and take them again?

MEASURED: In the playable code, the low grip puts the bottom mug 10 mm into the shelf. Opening the hand sends the stack through the oak. In this isolated trial, setting the mugs down on the wood leaves them intact, with no landing event. The guard can take them again, lift them and drop them on the board or past its edge. The open hand and flashlight still cross the stack. **Not installed.**

### Reproduce the test

Run from the repository root, one process at a time. The [shelf experiment](tools/mug-rest.mjs) checks the source hashes before loading separate in-memory versions of the body, hands and prop drawing. It does not include the R806 report change. The original game is the control.

```sh
node --max-old-space-size=3900 tools/mug-shelf.mjs
node --max-old-space-size=3900 tools/mug-rest.mjs
for hand in left right; do
  for ending in keep short cast; do
    for drop in board edge; do
      node --max-old-space-size=3900 tools/mug-timber.mjs "$hand" "$ending" "$drop" || exit 1
    done
  done
done
```

The [controller replay](tools/mug-retake.mjs) starts at the title. The hand argument is the initial working hand; Settings swaps the flashlight side before Night 2. The R806 `both` inputs are unchanged through Night 2 step 281. After the low release, lift the empty glove 260 mm, wait and return. Try the flashlight grip at 360, open it, close the working grip at 362, lift and carry. The two drop paths agree through 387. Release at 424 and try a fresh squeeze at 485. No rig placement, altered reach, moved shelf or injected outcome.

MEASURED: Six original input prefixes, twelve distinct continuations, 487 Night 2 packets each including Start. Grid SHA-256 `d72eec1de89aae347395bdce6175518b9156dfd5152d5457fdb5bc6176cba85b`: hash the array of `[hand, ending, drop, p.work, p.stop, p.prefix, p.controls]` in the loop order above using `p = extend(hand, ending, drop)` and `hash` from [listener-walk](tools/lib/listener-walk.mjs). The original [shelf trace](#shelf-contact-on-the-next-night) repeated.

### What changed on the shelf

The trial requires the full 55 mm radius foot inside the top of the office shelf. A zero-speed release already supported by the wood is a placement, not a throw. For a falling stack the trial tests the point where the descending segment reaches the top, and draws the broken copy at the impact height. The rule is limited to N31. A separate [mesh check](tools/mug-timber.mjs) tests the 40 mm board, inset 0.01 mm, against 784 intact or 504 broken triangles. Upward rays check the actual `office_wood` mesh. The observer reads the skinned hands and instanced flashlight as well as the stack.

| Night 2 step | Game | Trial |
| --- | --- | --- |
| 212, working grip at 1.19 m | Base at 0.89 m | Base at 0.90 m |
| 221, stationary release | Falls through the board | Stays intact and available where placed |
| 246 and 255 | Breaks on the floor, then one landing cue | No break or cue |
| 360 and 362 | No stack left to take | Flashlight grip does nothing; working grip takes it |
| 423 and 424 | Already broken | Base at 1.13 m, then released at zero speed |
| 436 and 450, over the board | No second impact | Breaks on the board, then one landing cue |
| 452 and 465, past the edge | No second impact | Breaks on the floor, then one landing cue |
| 485 | No pickup | No pickup after either break |

MEASURED: In the pictured left → right replay, the wood intersects the game stack on 212–235. In the trial there is no intersection at the 278 sampled poses from 209 to 486. The foot is supported through 365. The open right glove intersects the mugs on 353–361, before the second squeeze. Its minimum measured vertical clearance while holding is 0.05 mm. The left glove on the light intersects the stack on 212–393 over the board and 212–399 past the edge. The flashlight itself intersects on 212–395 in both. A supported stack is not a clean two-hand interaction.

MEASURED: [Pictures 1793–1795](kit/PROGRESS.md#latest-pictures) show the left `keep` comparison under inspection lighting. Hands omitted in 1793 and 1795 to show contact; both hands and the light included in 1794. The red cutaway marks material below the shelf top, not only the material inside the wood. The last row of 1795 follows the two landing heights with separate cameras. To recreate, use `node --max-old-space-size=3900 tools/mug-rest-views.mjs write out/work/rest564` only if that directory does not exist. Replace `write` with `check` to replay and compare the decoded pixels of a retained set.

UNKNOWN: partial overhangs, side impacts, crossings between samples, other props, museum-lit views and physical headset handling. Landing cues are events in the simulation, not an audio recording.

### Job 654 receipts

MEASURED: 54 serial starts from 06:36:24 to 07:08:10 MT through the clock tick. The monitor counted 1,572 awake seconds, 49 zero exits and [five exclusions](kit/PROGRESS.md#failed-qa-items). Lowest sampled free: 2,122,536 KiB. SHA-256 of the first 54 monitor lines in start order, each ending in LF: `788bc26baa76cc8340727dc6e4a434de6e1b5dbbbb175a6f18b0492c57cae537`. Stop at twice the estimate or the 2,101,248 KiB reserve. The replays are build tests, not quality rounds.

- One minute each for the R806 shelf control (40 s), the 40 footprint checks (6 s), the input grid (28 s), labels (6 s) and short checks. Two minutes each for prior receipts, journal and first pair drafts.
- Three minutes per game/trial pair. The twelve completed mesh checks, timberA through timberL, ran for 70, 72, 74, 72, 72, 76, 74, 72, 74, 70, 72 and 74 s. Both versions retained the original Night 1 outcomes: keep, Listener catch at 41896; short, catch at 42376; cast, dawn at 43186. The two throws left at 41805, hit the floor at 41860 and registered at 41865.
- Four minutes per picture job. Exclude the first 150 s draft. The corrected write took 162 s and the fresh replay check 160 s. The two pictured pairs are repeats, not two more cases. The retained JPGs differ from the freshly encoded bytes but all three decoded RGB buffers match. After the tick, an independent 26 s check of the input grid reproduced the six prefixes and twelve controls. Each pair of drops first differs at 388.

MEASURED: SHA-256 of the four new scripts, the pictured comparisons from the replay, and the decoded RGB of the [attached JPGs](kit/PROGRESS.md#latest-pictures):

```text
94b8e261dfdfa302fdf32a19401359f79ff8323fad58a11ad814bbb8ebcacd87  tools/mug-rest.mjs
67a14f83f0f3a48ad88315af4d4f4b55474acbe8026fbe4153e53bd7e69fa068  tools/mug-retake.mjs
0b9de7f6086a0e69c6b9cb57658c6b4a204d22c195d6606f6f8e17d1c41e4034  tools/mug-timber.mjs
bd9d8894b5d7894a716c565a20e54a817acfc1e888b2c5aa986ba47cf06ba6d7  tools/mug-rest-views.mjs
cd0f9353ef298ded22b6b4cfcc1710397d38735261579e02ae7e820f721d4c73  left keep board
f5e0c98df59bf877e53f95d20c2ad0156c34fef676a34da3c34e771a28725619  left keep edge
3d8d40547ee968e7a0868bb54d867b69de2292fcdcb7681b07c0fcab9b8da704  1793 RGB
317380873123460919855e25554de180ed52249a9bb20c434046d410417fd997  1794 RGB
20624a57cfff646610d4ba8b1ba2cc3e4b083ec07ee9f11565a14a5983fb9df4  1795 RGB
```

MEASURED: [Preview 06](kit/mail/lead-991-night.md#preview-06) is still the latest clip. No new encode. The two local paths are hard links to the 12,175,698-byte original. The retained sharing copy reconstructed in memory from `out/work/preview467.json` was 12,188,553 bytes, SHA-256 `51c7bbdcf1ef4f3e32a55e97700c419c0ea32e9a77fea10335bcb9b29e2e9453`. Matching video payload and packets, 780 frames, 960×540, 30 fps, 26 s, no audio. Flashing lights at 13–14.5 s.

R808: [Next check and safeguards](kit/PROGRESS.md#session-log).

## R808

Dec 28, 7:54 AM MT. MEASURED: the empty working glove can return above the mugs without crossing them in these replays. The flashlight and the glove holding it still pass through the stack. This is a [drawing experiment](tools/mug-palm.mjs), not a gameplay change. Both sides use the [R807 shelf trial](#r807). Neither includes the R806 report change.

### The returning hand

The guard sets the mugs on the office shelf, lifts the free hand, lowers it and squeezes again. The earlier drawing left the fingers partly curled after release. On the way back the glove crossed the rim before the squeeze. The revised drawing opens the fingers at release and blends toward the level pickup pose as the empty hand approaches a placed stack from above. It does not draw the hand toward the stack horizontally.

MEASURED: 12 paired controller replays. Each checked the posed meshes at all 278 Night 2 steps from 209 through 486 on both sides. The two hand assignments, three first-night endings and two drop paths repeat the same R807 inputs. Physical grips were 80 mm apart at 221, 359 and 362. The working wrist stayed at grip space, the other at target-ray space. The two versions matched on the controller packets, wrist anchors, opposite glove, metal, beam, stack, wood, events and results. Only the working glove vertices differed, on 221–320 and 339–361.

| Check | Earlier shelf trial | New glove trial |
| --- | --- | --- |
| Both finger curl readings zero from 221 to 361 | 40 of 141 | 141 of 141 |
| Working glove crossing mugs | 353–361; peak 143 faces on right, 148 on left | No sampled crossings |
| Peak movement at first pickup, step 212, right / left | 288.980 / 288.835 mm | 288.980 / 288.835 mm |
| Peak movement at release, step 221 | 0 mm | 72.075 mm |
| Peak movement when taking again, step 362, right / left | 288.980 / 288.835 mm | 72.075 / 72.075 mm |
| Working glove crossing flashlight metal | 212–284 and 362–366 | 212–220 and 362–366 |

MEASURED: movement here is the largest one-step displacement of a corresponding glove vertex after removing tracked wrist translation. The wrist orientation was fixed. The first pickup still jumps, and the new release moves more than the old one. The vertical gap above the stack measured 15.009 mm at 221, 359 and 361, then 0.05 mm at 362. Both pictured replays also checked every posed vertex across the 141 open samples: minimum gap 15.008722 mm. Neither trial showed the two glove meshes intersecting each other at the sampled steps.

MEASURED: the opposite hand and its flashlight still crossed the mugs in both versions. Counts are steps with at least one intersecting face, followed by the peak number of intersecting faces on that object, not a depth measurement.

| Working hand on Night 2 | Drop | Light glove steps, peak | Flashlight steps, peak |
| --- | --- | --- | --- |
| Right | Board | 212–393, 383 | 212–395, 110 |
| Right | Edge | 212–399, 383 | 212–395, 172 |
| Left | Board | 212–396, 304 | 212–397, 129 |
| Left | Edge | 212–390, 304 | 212–389, 129 |

MEASURED: Night 1 ended with Listener catches at 41896 and 42376 or dawn at 43186. The two throw paths hit the floor at 41860 and registered at 41865. Night 2 kept the quiet set-down at 221, failed flashlight-side grip at 360, fresh pickup at 362 and drop at 424. Break and single landing cue were 436/450 on the board or 452/465 on the floor. No pickup at 485. Intact support lasted through 365; fragments on the board were supported from 436 to 486. Neither stack entered the wood.

UNKNOWN: motion between samples, different wrist turns, other approaches, lit visibility, comfort and physical controllers. This test is not a clearance to install either change.

### Replaying both assignments

From the repo root, run one command at a time. The first argument is the Night 1 working hand, not the hand pictured on Night 2. Settings exchanges the flashlight side. The [checker](tools/mug-palm-check.mjs) loads separate source-checked modules, replays from the title and compares the resulting geometry and events.

```sh
node --max-old-space-size=3900 tools/mug-palm-check.mjs grid
for hand in left right; do
  for ending in keep short cast; do
    for drop in board edge; do
      node --max-old-space-size=3900 tools/mug-palm-check.mjs "$hand" "$ending" "$drop" || exit 1
    done
  done
done
```

MEASURED: the grid has six prefixes, twelve distinct continuations and 487 Night 2 packets per continuation. Board and edge diverge at 388. In loop order, SHA-256 of the JSON arrays of input rows and of result digest strings respectively: `d72eec1de89aae347395bdce6175518b9156dfd5152d5457fdb5bc6176cba85b` and `33898ec4b09dcc6ef348b136de76fc7e84bc422653f6639425de30ef860c51f9`. Use the `inputs` property of each result for the first array and the 64-character hash after `R808 pair` for the second. No whitespace or trailing LF.

For [pictures 1796–1798](kit/PROGRESS.md#latest-pictures) run `node --max-old-space-size=3900 tools/mug-palm-views.mjs check out/work/palm565` against the retained set. Use `write` instead of `check` only with a nonexistent output directory directly under `out/work`. The [picture tool](tools/mug-palm-views.mjs) uses the left/keep/board and right/cast/edge visits, 11 distinct poses and 14 panels. Each comparison row shares its camera. On 1798 orange marks whole intersecting faces. All geometry stays in place. These are inspection views, not museum-lit game frames.

### Job 655 receipts

MEASURED: 41 serial starts from 07:21:11 to 07:54:39 MT through the clock tick, 1,738 monitor seconds, 37 zero exits, [four exclusions](kit/PROGRESS.md#failed-qa-items). Lowest sampled free 2,121,492 KiB. SHA-256 of the first 41 monitor lines in start order, each ending in LF: `4a0c2ceabb5a5a871336d5827f37872c9fb6531f06dd0319eff1c6e8a6914188`. Stop at double the estimate or the 2,101,248 KiB reserve. Quality remained paused.

- One minute each for short checks, including the grid (26 s), labels (6 s) and Preview 06 (4 s). Two minutes each for receipt checks, the two probes (40, 44 s), two glove visits (40, 42 s) and the sample (42 s).
- Three minutes per pair. Exclude the 74 s draft. Corrected comparisons in run order A, L, B through K took 74, 74, 74, 72, 76, 76, 76, 70, 70, 74, 72 and 70 s. The aggregate is in loop order A through L, not execution order.
- Four minutes per picture job. Discard the repeated camera draft (154 s). The corrected write (178 s) and independent replay after sharing (176 s) matched on both result hashes and all three decoded RGB buffers. The shared file bytes changed. The pictured repeats are not additional cases.

MEASURED: SHA-256 of scripts, pictured results and decoded RGB:

```text
cd1ea991ddab2f21d48705bf7ad85d269a5ffce993b1678275e22e4bc0045e29  tools/mug-palm.mjs
fd20bace9e6c6d8d1298ee10ce4c7b728e3d85312ab6dd22eaa1b2e9e1e23ed9  tools/mug-palm-check.mjs
d2c0acac247a8c99cbda8eb691ec683c5b2048cbc93f06df928cbee714060cbd  tools/mug-palm-views.mjs
60a47c51d33aedffb85d142d99f030f9adba938b6bde0cd1f9a3a0c02f0e37d6  left keep board
8e129325eb1df005cfc861b2852c1c2d14374076ebb9651d8a1732ac697a8c9e  right cast edge
fc032832c35e6d7d9ade5411139bd680781b799d7d9c01bf2c2b3097e7ee2ad2  1796 RGB
e158439cc47d88d6b828f0ede39dfb43c4717a8ead1916a422189965082419cf  1797 RGB
a3a8d588bc76a391769faf17333daec57733f9b8fcff985cd11c9528e3ca441a  1798 RGB
```

MEASURED: [Preview 06](kit/mail/lead-991-night.md#preview-06) remains the latest video. Its original and reconstructed sharing copy again matched on the video payload and 780 packets, 960×540, 30 fps, 26 s, silent. Flashing lights at 13–14.5 s. No new encode.

R809: [Two-pursuer sprint, trolley and handoff](kit/PROGRESS.md#session-log).

## R809

Dec 28, 8:30:38 AM MT. Phase 5, “Between two”, seed 425. MEASURED: a change of pace over the last two forward stick samples, not taking the trolley sheet, separated a search from a catch. On the sprint, the player could look back at the Listener and turn forward into the Lamplighter without slowing down. This is a controller and geometry test. No changes to play, lighting, enemies or catch timing.

### The sprint

MEASURED: the [replay](tools/crossfire-run.mjs) starts at the title, drives the installed VR input path and compares each body step and each rules update against the unsplit controls. Times are elapsed night seconds, not the tablet clock. The rules run every 15 body steps at 60 steps/s. A hit on a rules update first appears on the next body step.

| Visit | Start moving at D11 | Listener hunts | Lamplighter hunts | Guard between both, rule samples | Catch | Body step |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| west, light on | 279 | 280.5 | 281.75 | 13 | Lamplighter 284.75 | 17086 |
| late, light on | 281 | 281.25 | 282.75 | 11 | Listener 285.25 | 17116 |
| dark, light off | 279 | 280.5 | 285.25 | 3 | Lamplighter 285.75 | 17146 |
| shoulder, light on | 279 | 280.5 | 281.75 | 13 | Lamplighter 284.75 | 17086 |

MEASURED: shoulder uses recorded head poses, not a camera cut. Steps 16851–17031 cover 12 m at a run. The head turns 150° and dips 8°, holds from 16923 to 16959 (0.6 s), then returns. Left-stick direction compensates for the turn. The ordinary west and shoulder visits have the same ending, not identical footsteps.

MEASURED: the [earlier route](kit/mail/lead-1094-look-back.md) listed a later shoulder catch. The optional sight comparison loads the [pre-R672 simulation](tools/lib/chiller-id.mjs) from Git only for a separate observer, verifies both source hashes and checks the same guard steps and rule inputs through the earlier catch. At 281.75 s on shoulder, the test from the old map positions missed the beam; the test at the moving positions found it. The Lamplighter started hunting at 282.5 s in the old rules versus 281.75 s now, and caught the guard at 285 s versus 284.75 s. West's hunt changed from 281.5 to 281.75, late's from 283.25 to 282.75. Neither of those catches changed. Dark matched throughout.

### The last footfall at H9

MEASURED: four leaves on 16579, five on 16580. Grips land at 16844 and 16845. Both enter on 16846, become hidden on 16921 and first display the hidden view on 16930 and 16931 respectively. The open-hand controls keep the reach and remove only the grip. All ten approaches start a Listener hunt at 279.5 s.

| Visit and its open-hand control | Pace sampled at 279.75 s | Last step heard | Distance to H9 at entry check | Result on both controls |
| --- | --- | ---: | ---: | --- |
| four | still | 279.5 s | 2.61 m | Search 282.25, give up 292.25 |
| five | walk | 279.75 s | 2.11 m | Caught 282.25, step 16936 |
| hush (walk, walk, sneak) | sneak | 279.5 s | 2.61 m | Search 282.25, give up 292.25 |
| heel (walk, sneak, walk) | walk | 279.75 s | 2.11 m | Caught 282.25, step 16936 |
| soft (three sneak samples) | sneak | 279.5 s | 2.61 m | Search 282.25, give up 292.25 |

MEASURED: hush and heel exchange full and half forward tilt at 16770–16771. The rest of the input tape, the endpoint and the distance used for hearing match. At 279.75 s the path between moving positions is 7.864192591480207 m, not the 8.87 m between nodes. This falls outside the 2.5 m sneak radius but inside the 9 m walk radius. Earlier walking in the same rules interval would mask a quiet step, so the [checker](tools/crossfire-check.mjs) reconstructs the loudest pace of all 15 steps per update.

MEASURED: entering cover makes a separate 2.5 m sound at the H9 node at 282 s. On heel and five the Listener hears it and knows the hiding place. With no grip it still catches the stationary guard outside cover on the last update of its 2.5 s memory. On hush, four and soft the last sound it heard is already 2.75 s old at contact time. Those runs survive through the last check at 309.75 s, not a full night. The isolated stick pulses test the rule, not a recommended move for players.

### Where the pursuers appear

MEASURED: [stereo depth](tools/crossfire-depth.mjs) at 100 displays across eight visits, 640 × 640 per eye, 63 mm eye separation, 1,844 ray checks. Counts are left/right samples of the head only, after opaque geometry, the clear part of the hiding opening and its inner grip. A jaw, ear or bulb is not a head sample. The test compares the complete opaque scene to the separately measured layers. It checks all vertices against the view planes before calling a whole model out of view.

- Shoulder: Listener 240/237 at 16959, Lamplighter 77/76 at 17031 and 7,193/7,258 on the final running step 17085. At contact the Lamplighter has 11,570/11,689. The player's head turned; neither pursuer was repositioned.
- Hush: Listener 951/879 at 17041, 181/94 at 17101, against the left edge both times. The open-hand control has no Listener head samples at either step. The same outcome does not give the same view.
- Heel: at contact the hiding overlay is off. The whole Listener is beyond the left, lower and near planes in both eyes. Neither eye has a projection through +6. At +7 the body reaches both but the head only the left (2,651/0). At +8 the head reaches both (23,873/15,311), cropped by the edges. At +18 it has 104,189/104,416. Without the grip the head already has 33,316/38,726 at +6.
- Late: the Lamplighter in front has 64/62 at contact, but the Listener making the catch has 0/0 until +9 (4,991/3,913). Dark: the Lamplighter has 0/0 at contact and first reaches both at +6 (12,883/734).

UNKNOWN: recognition, contrast in museum lighting, the effect of the fade, headset comfort and physical Quest timing. These are inspection colours on posed stand-ins, not claims about lit frames. Do not turn the player's head or alter detection to disguise the gap between the catch and the first two-eye view.

### Replaying the comparison

Run from the repo root, one process at a time. Use the same asset set and Node 20.20.2. The sight check requires Git history. Numeric marks are body steps, `c0` is contact and `cN` is N steps after it. Bash expands the ranges.

```sh
set -e
js() { node --max-old-space-size=3900 "$@"; }
js tools/crossfire-check.mjs
js tools/crossfire-check.mjs --sight
depth() { js tools/crossfire-depth.mjs "$@"; }
depth heel 16845 16935 c{0..12} c18 c84
depth west 16959 17031 17071 17080 17085 c0 c18
depth dark 16959 17031 17085 17131 17140 17145 c{0..12} c18
depth late 16959 17031 17085 17101 17110 17115 c{0..12} c18
depth shoulder 16851 16923 16951 16959 17031 17071 17085 c0 c18 c84
depth hush 16845 16931 16935 16936 16948 16961 16981 17011 17041 17101 17206 17251 17536 18600
depth heel-open 16845 16935 c0 c6 c7 c8 c9 c18
depth hush-open 16935 16936 17041 17101
js tools/crossfire-views.mjs check out/work/crossfire566
```

For [pictures 1799–1801](kit/PROGRESS.md#latest-pictures), use [write](tools/crossfire-views.mjs) instead of check only for a new directory directly under `out/work`. MEASURED: three rows per picture, both eyes uncropped. Sharing changed the JPG byte hashes. A fresh replay against the delivered files matched every decoded RGB byte.

### Job 656 receipts

MEASURED: both runs of the full checker matched. Per run: 14 different controller tapes, 247,778 body steps on the first nights, 16,526 rules callbacks, 380 hearing checks, eight catches with reports and restarts. Each catch was followed through its 180 display steps, the title and the first 15 body steps on seed 426. The other six visits ended before dawn. No performance or visual pass inferred.

MEASURED: 53 serial starts from 08:05:58 to 08:30:40 MT through the status tick, 652 monitor seconds, 50 zero exits, lowest sampled free 2,120,552 KiB. No overrun. Stop at twice the estimate or the 2,101,248 KiB reserve. The first 53 monitor lines in start order, each ending in LF, have SHA-256 `5347ef7c1fa63fab7418aa180afbc6e203f1e03c06c062c16837bb34ca801f78`.

- Thirty one-minute estimates, 96 s total, including the historical sight check (12 s), syntax, normal sync, Preview 06 and clock checks.
- Seventeen two-minute estimates, 264 s total, including heel's contact series (24 s) and picture write (28 s). Exclude two early rehearsals (14, 10 s): incorrect assumptions about aiming at H9. The corrected check reads the installed angle in degrees.
- Six three-minute estimates, 292 s total. Exclude the first grid (54 s): survivors had extra display marks after the other visit ended. Compare displays through shared contact and unsplit inputs to their end. The two good grids took 54 and 52 s, the sprint and cover depth sets 56 and 48 s and the picture replay 28 s.

MEASURED: SHA-256 receipts. For each stdout group keep only lines beginning with the listed labels and a space, including the final LF, in command order. Pair and Depth cover the eight depth commands only, not picture repeats.

```text
b6c093addc66bd017d604fe967e35dac87b427b920b574a3fe3e6e23c8904da6  tools/crossfire-run.mjs
f746bfe272856fc7f91a4e76dff377ea0cc6f6a13130f51d0e1dd1c820563287  tools/crossfire-check.mjs
8b2cc807b51645cc2674afe13f9853c8cf31223a08d0105766775f4681c1acfb  tools/crossfire-depth.mjs
a2776b5832163aa1fc1edd8899a32c795ca0618f0aa5c887bc60f8e43a2d87de  tools/crossfire-views.mjs
fe4b329e58a7bf99f12668ffa153744a74b0fccf79fc500e0a9b713e2df057e3  Visit and Paired, one full run
62f70fbc8338d2f502c37b52c057f73e46b34fa935b238b948ba33052e12dbed  ordered result stamps, Paired
d9948e834af894a89616e722a4525f49d8206bb74d022641caaa91af41efd105  ordered control hashes, Paired
caaec2fb8b782c9c3bb51816698cf895a13095bc44a0c0c5b915a1f1391eadf1  sight records, Sight
5302265ab1bf71c28ddee9fbcb7f7a2f95ca7a9625f72a24b736249fb2527188  Pair stdout
27202d5e74664e0578ce7fc4cc55a730b519d60e297b4d444bad5523f14ded51  Depth stdout
80eb22adde0e71379a8b87e08012143b15e0c6f140e7ba70642b3b0596961b78  1799 RGB
b97aa4225bf5bd5e1c7cdbf59937568edae3ce921215f57e0367e631b1ad07ec  1800 RGB
aa87021bfec52492354868fce19b1ee9911f3eaf8206433e8a1a87e13e77f1c0  1801 RGB
```

MEASURED: [Preview 06](kit/mail/lead-991-night.md#preview-06) remains unchanged, silent, 780 frames, 960 × 540 at 30 fps, 26 s. Flashing lights at 13–14.5 s. No new film render.

R810: [H9 exit, tablet timing and the Plant room breaker](kit/PROGRESS.md#session-log). Use the original early prefix through 18600, not the last-footfall variants.

## R810

Dec 28, Phase 5, seed 425. MEASURED: from under the Service corridor trolley, the guard could wait five seconds, push out with the left hand, sprint to the Plant room and restore power. With a shorter wait, one step of sprint timing separated a successful lift from a catch at the lever. This is a replay of the existing game, not a change to how the player moves or the creatures hunt.

### From cover to the breaker

MEASURED: the [controller check](tools/afterlight-check.mjs) keeps all 361 packets of the [original early visit](tools/lib/after-cover-route.mjs) through step 18600, not the nearby R809 entries. Each visit starts at the title, uses both tracked controllers and leaves the flashlight off during this section. Times are elapsed night seconds. The rules read 15 body steps at a time, 60 steps per second. The first body step showing a rules result follows that update.

| Visit | Clear of H9 | What the pursuer did | Outcome |
| --- | ---: | --- | --- |
| glare / cover | 314 s / still inside | Lamplighter located H9 at 310.25 s | Caught in both at 314.75 s, step 18886 |
| dim, no first tablet check | 314 s | No new hunt | Power restored at 331.75 s |
| sprint / walk after a 16 s watch | 330 s | Listener hunted from 331.5 s | Caught at 337.5 / 339.75 s |
| sneak / palm | 330 s | Listener heard three updates, gave up at 342.75 s | Power at 371.25 s / no repair |
| held / held-palm, five more seconds | 335 s | No steps heard after the watch | Power at 352.75 s / no repair |
| edge / edge-palm | 334.5 s | Listener hunted from 339.75 s | Both caught at 349.5 s, step 20971 |
| late / late-palm | 334.5 s | No steps heard after the watch | Power at 352.25 s / no repair |
| extra, one more step of waiting than edge | 334.5 s | No steps heard after the watch | Power at 352.25 s |
| stay / pause, open hand at H9 | Still inside | No new hunt during these samples | No exit, no repair |

MEASURED: on glare the Lamplighter detected the raised tablet from 13.781 m without seeing the hidden guard directly. Leaving the hand open at the exit did not save the guard on cover. Removing the two X presses on dim did. At the later check, moving the open hand through the same 18 cm push did not leave H9. Compare stay with sprint and pause with held.

### One click at the hearing limit

MEASURED: edge and late both wait 270 body steps after the first tablet lowers. Only the left stick click moves, from 20385 to 20386. The [test](tools/afterlight-check.mjs) checks the full controller rows, including the unused part of the route after contact. It computes sound from the fastest pace during each rules interval and measures the path before the Listener moves.

| Rule time | Earlier click | Later click |
| --- | --- | --- |
| 339.75 s | Run, 19.880013 m inside a 20 m radius | Walk, 19.851430 m outside a 9 m radius |
| 340 s | Hunt already under way | Run, 21.132422 m outside a 20 m radius |

MEASURED: edge triggered 33 heard updates through 347.75 s. The Listener arrived after one of the three repair seconds. With the left hand open, the same route ended in the same catch with no repair progress. On late the guard finished 3.33 cm short of the earlier position because one running step became a walk. On extra the guard waited 271 steps instead and kept the original endpoint. Both successful lifts turned the breaker light green. The tablet text then listed only the Armour hall motion sensor. On the matching open-hand visit it still listed the breaker too.

STATED: keep the five-second wait as the route to continue. The single-step difference is a test of the hearing rule, not advice to a player. Do not turn the player's head or change movement speed, detection, the cover or the catch.

### What the two eyes show

MEASURED: the [ten-room fixture](tools/afterlight-room.mjs) verifies 42 files and loads the mounted breaker, not a replacement handle. The [geometry test](tools/afterlight-depth.mjs) checks both creatures against both lenses. Opaque surfaces, the tablet, the clear band in the hiding place and its inner grip are accounted for separately. The lamp on the breaker is identified by its instance, position, size and colour. The tablet surface is not a rendering of the camera feed or words.

MEASURED: [pictures 1802–1805](kit/PROGRESS.md#latest-pictures) cover 12 paired displays, 640 × 640 per eye, with 188 ray checks on the delivered replay. Counts below are left/right head samples, not whole creatures or a recognition score.

- 1802, glare. At 18720 the tablet covered 56/58 Lamplighter head samples, leaving 0/0. At 18721 the lowering tablet left 56/54 clear. At contact there were 11,016/7,104, cropped at the top.
- 1803, sprint. Before the sprint the guard turned 18° without moving between 20026 and 20038. At the corner 16/107 Listener head samples were clear. Then the wall covered 3,309/3,216 and no part of the Listener remained in the two views. At contact +9 there were 1,375/4,137 head samples along the lower edge.
- 1804, edge. At 20970 no Listener head samples were clear. At contact +12 the left glove covered 354/465 and the lever covered 352/322, leaving 417/332 clear. At +18 the head filled 159,484/160,237 samples. The repair had stopped.
- 1805, late. At 21136 the green light occupied 1,294/1,315 samples. At 21417 the raised tablet covered it. The text was checked separately in the game state, not read from this picture.

UNKNOWN: actual contrast in the dark, legibility of the tablet, whether there is enough warning for a person, controller comfort, and signed-out Quest performance. Inspection colours on stand-ins are not lit frames. Keep the missed warnings open.

### Replay the breaker test

Run one command at a time from the repo root. Use Node 20.20.2. Numeric marks are body steps, c0 is the catch and cN is N steps later. The scan checks the view planes only. It cannot prove visibility.

```sh
set -e
js() { node --max-old-space-size=3900 "$@"; }
js tools/afterlight-check.mjs
js tools/afterlight-depth.mjs scan glare sprint walk edge
js tools/afterlight-depth.mjs glare 18720 18721 c0
js tools/afterlight-depth.mjs sprint 20026 20038 c9
js tools/afterlight-depth.mjs edge 20970 c12 c18
js tools/afterlight-depth.mjs late 20970 21136 21417
js tools/afterlight-views.mjs check out/work/afterlight567
js tools/crossfire-check.mjs
js tools/crossfire-views.mjs check out/work/crossfire566
```

Use [write](tools/afterlight-views.mjs) in place of check only to create a fresh output directory immediately under `out/work`. MEASURED: the delivered files have different byte hashes from the encoder output. All four decoded RGB arrays matched a fresh replay after sharing. The R809 checks and three earlier pictures still passed with the shared code.

MEASURED: only sneak differed between the unsplit tape and the added display samples. At 22276 the last use bit changed from true to false. The mounted handle reads the last display pose. Position, heading, pace, cover, lights, rules and result matched. The [driver](tools/crossfire-run.mjs) compares every installed step including use to the reference at the same display cadence. It returns the mounted objects after each reference run. Do not discard the differing bit or treat the unsplit tapes as identical.

### Job 657 receipts

MEASURED: the full controller check ran 16 distinct input tapes, with six catches, 333,292 first-night body steps, 22,229 rules callbacks and 2,389 hearing checks per run. The result and control digests matched on repeat. The last run also matched the 12,995 bytes of checker output by SHA-256. No dawn result is claimed for these visits.

MEASURED: 79 serial starts from 08:36:22 to 09:10:11 MT through the status tick. Of these, 73 exited zero. Total 1,438 monitor seconds, minimum sampled free 2,119,416 KiB. No overrun. Stop at twice the estimate or the 2,101,248 KiB reserve. SHA-256 of the first 79 monitor lines in start order, each ending in LF: `8fda34617fbf52d4b042322e37fc7a1303a76eef4652f96a77fbe848e1c06096`.

- 37 one-minute estimates, 188 s total.
- 31 two-minute estimates, 622 s total.
- 11 three-minute estimates, 628 s total.
- Excluded from results, not from the time totals: rulesBoot (2 s), story (6 s), mountedPath (14 s), layers (16 s), first810 (18 s), plates567 (24 s). No claim of identical output for the earlier setA and setB runs.

MEASURED: R809 controller check (54 s) and picture replay (28 s) passed. The later full R810 checks took 86 and 80 s before the tick. The delivered-picture check took 44 s. After the tick: name check (8 s), second delivered-picture comparison (40 s), kit read (2 s), final controller check (80 s), updated kit read (2 s), syntax, gate and JPG hashes (4 s). All exited zero. The four delivered images each decoded to 8,064,000 RGB bytes.

MEASURED: SHA-256 below. Checker stdout includes all Route lines and the Afterlight line with final LF. The next two digests are the ordered arrays reported on that last line. For the delivered JPGs use Sharp, remove alpha and hash raw RGB. [File sizes and encoded hashes](kit/PROGRESS.md#latest-pictures) are separate.

```text
777986187e76832d085905807191745295bee0624a7e01c0caadbc018b0a91ae  tools/afterlight-check.mjs
0d6a8aba7bc8287919486db23d043b9834e57a29d6c8b62ca049fee5990f6354  tools/afterlight-depth.mjs
c1f138e6eeff76325fec2274b87ee69bf31779b902e40309db7cb78fb625a92e  tools/afterlight-room.mjs
df72bd4160589597ecb4f70e0178c6283c8c5ffbba01d1ae1dd10fb83174ed50  tools/afterlight-views.mjs
006d91d139b18c26fa37b2b68e91111dee29a246e6f9cb83c9c0c14ca1b35741  tools/crossfire-run.mjs
1d53e73ff94e02805308ae244e4c9827c552162750f130786c811a22872a2b44  tools/crossfire-depth.mjs
2f21831b33c1128e609bb872e79ccff22b89e0a34df04468b9885e43c6f23f44  tools/crossfire-views.mjs
f547d46be8dd6762b8e0d60ef673515b656f1616755106fee8b569b21f114ea8  checker stdout
1794d3e501951f3c2e204c2d5b271821c2eb10825ad57dca7bc49444108aa6ee  ordered result stamps
ad7bf7df184c3b860b65aa0e505bf31bceccef74f16b4ed669c264667bb8476d  ordered controls
60f7b13942a3c8b7afc90f6017108e0f068c0c5bcec4efe9320af1f259d9afdb  1802 RGB
14585a49eba7fbffd2d1a82af3a69b85b2fcc4608f8cefc3a404cbcfe6143db9  1803 RGB
2af3efa6ef160e2ad03a68f560e69ab9aeef872ebce76ab549a65639d20f530f  1804 RGB
6d574c2476fac84b5cfe78d60eb7a2b4cfbd8f110c7a55b27043525c07bb6ec4  1805 RGB
```

MEASURED: [Preview 06](kit/mail/lead-991-night.md#preview-06) remains the latest clip, silent with flashes at 13–14.5 s. No new film render.

R811: [Continue the five-second route from the breaker through dawn](kit/PROGRESS.md#session-log). Use the original 531 held packets through step 21477, not the close sprint pair or a display-split input.

## R811

Dec 28, Phase 5, seed 425. MEASURED: the same short press of Enter on the Armour hall keypad could leave the alarm on or clear it. Moving one display update by a single body step changed the outcome from escape at dawn to a Lamplighter catch at 4:17 AM. The difference started on key 1, not Enter. An isolated test corrected the count. The playable game is unchanged.

### From the breaker to dawn

MEASURED: [the input check](tools/daybreak-tape.mjs) uses the 1,022 packets of the [mounted route](tools/lib/after-cover-morning.mjs), including the original 531 through step 21477. The guard waited five seconds under the trolley, pushed out, sprinted to the breaker, walked west to the keypad and then east through the Sculpture court to the office. Left finger on the buttons, flashlight in the right hand. No teleport, aim correction, extra turn or change to detection.

MEASURED: [the replay](tools/daybreak-check.mjs) checks every step and rules callback against a second driver at the same display times. It also compares that reference with and without the observation marks. Seven distinct sequences of per-step inputs give 16 schedules. The input check includes head and both controllers, even the unused steps after an early catch. The complete first night takes 43,186 body steps and 2,880 rules callbacks. Times in the table are the game's rules clock, not wall time.

| Time | Full hold in the current game |
| --- | --- |
| 26.25 s | Armour hall motion sensor (J6) trips. |
| 282.5 s | Plant room breaker (J1) trips. |
| 352.75 s | The guard restores power. The sensor is still active. |
| 424.5 s | Enter clears the sensor. The strobe and its lure stop. |
| 510.5 s | The recorder (J11) fails. The cameras go out. |
| 530 s | The Statue wakes. |
| 541.5 s | Restart restores the cameras. No faults remain. |
| 719.75 s | Last rules reading. The game reports 6 AM and releases the chain. |

### Why the same hand motion changed the ending

MEASURED: the [button reader](src/xr/fix.js#L909-L916) compares the pressed key to the turn last set by a [display update](src/xr/fix.js#L949-L955). The rules award a quarter second at a time. The first four payments on key 1 are at steps 25140, 25155, 25170 and 25185. The last payment is reflected at 25186. In the paired routes only the split of a 60-step hold changes, from 45 + 15 to 46 + 14. The poses, stick inputs, button states and duration are identical.

MEASURED: at 25200 both eyes have identical depths and object labels in the pair. The ring points to 5 while the finger remains on 1. The earlier picture left a true use bit for the next rules call. The later picture left it false. That extra quarter on 1 can pay for a missing quarter on Enter. These are deliberately grouped controller samples, not a measured headset refresh rate.

| Current game | Credits on 1, 5, 9, Enter | Sensor | Result |
| --- | --- | --- | --- |
| full, before | 5, 4, 4, 3 | Fixed at 424.5 s | Escape |
| after, dense | 4, 4, 4, 4 | Fixed at 424.75 s | Escape |
| short, early | 5, 4, 4, 3 | Fixed at 424.5 s | Escape |
| late, last, fine, gap14 | 4, 4, 4, 3 | 15/16 | Caught |
| gap15 | 5, 3, 4, 3 | 15/16 | Caught |
| one | 5, 0, 0, 0 | 5/16 | Caught |
| shallow | 5, 4, 4, 0 | 13/16 | Caught |

MEASURED: all seven short schedules pull off Enter after 25470. The isolated 15-step gap loses a credit on 5 as well as taking a fifth on 1. Checking only the total would miss that. Holding 1 alone cannot clear the panel. A 5 mm press misses the 6 mm threshold. The full press reaches 12 mm.

MEASURED: [the trial](tools/daybreak-trial.mjs) checks the physically pressed key against the current fraction of J6 already paid. It uses the mounted part's lower and upper bounds, not the previous ring or an assumed equal split. It runs in a separate Node process with the source hash checked before loading. No game file is rewritten. The four long holds all give 4, 4, 4, 4 and finish at 424.75 s. All seven short holds give 4, 4, 4, 3. The alarm stays on and the Lamplighter catches the guard on all seven.

### The pursuit and the last repair

MEASURED: on the failed keypad routes the Lamplighter saw the guard at 515 s, 4.229477 m away (rounded). The next two distances were 2.360414 and 1.590839 m. Contact was step 30931, 515.5 s. The report named the Lamplighter, 4:17 AM and one repair. Both the motion sensor and cameras were still broken. There was no such sighting after the breaker on the successful keypad routes.

MEASURED: the recorder pair differs in the left finger position on step 32490 only. Holding through 32489 left 31/32 credits. The cameras stayed out and the game reported two repairs and chained doors at 6 AM. Holding through 32490 earned the last credit at 541.5 s. A separate one-second interruption preserved the first 16 credits and ended with working cameras at 542.5 s. All three used the same keypad route. The [ending check](tools/crossfire-run.mjs) follows the nine links and lock, the title report and a fresh trigger into Night 2, not just the win flag.

MEASURED: on the new night, seed 426, both rings were off, the tablet was down and no faults remained. The cached left fingertip at the zero-step start differed by prior ending. At 15 steps there was one matching tip, body sequence and session state across the set. This does not establish that the first picture is clean.

### What the pictures establish

MEASURED: [the stereo check](tools/daybreak-depth.mjs) uses the mounted controls, both signal instances and the ten door hardware instances in the same ten-room fixture. [Pictures 1806–1809](kit/PROGRESS.md#latest-pictures) show 12 paired views. The replay also checked a matching control at 25200, for 196 ray checks in all. The inspection colours identify surfaces, not their brightness in the game. The detail views enlarge the same 160 × 160 window per eye four times without moving the camera. The chase uses both full 640 × 640 views.

- 1806: at 25497 the earlier schedule has 512/517 green samples, left/right. The later one has 53/53 ring samples and no green.
- 1807: head samples at 30901 are 548/543. At 30930 the whole Lamplighter is beyond both right edges, not behind a wall. At contact +18 there are 43,092/43,442 head samples. This is not a claim about the first step back in view.
- 1808: at 32498, the shorter hold leaves 1,923/1,926 red samples. The longer hold gives 2,046/2,045 green.
- 1809: at dawn +147 the lock covers 208/208 samples on the chained doors and 104/104 after it falls. The middle row is the successful run at +100, not a continuation of the failure.

UNKNOWN: how often the timing fault occurs in live play, whether a person would see the warning, the first Night 2 hand position under game lighting, controller comfort and Quest performance. The tests force display groups through the XR test interface. They do not measure the browser's live clock, the lit scene or hardware.

### Reproduce the three endings

From the repo root with Node 20.20.2, one command at a time:

```sh
set -e
js() { node --max-old-space-size=3900 "$@"; }
js tools/daybreak-tape.mjs
js tools/daybreak-check.mjs
js --import ./tools/daybreak-trial.mjs tools/daybreak-check.mjs trial
js tools/daybreak-depth.mjs early 25200 25497
js tools/daybreak-depth.mjs late 25200 25497 30901 30930 c18
js tools/daybreak-depth.mjs chained 32018 32498 d147
js tools/daybreak-depth.mjs escape 32498 d100 d147
js tools/daybreak-views.mjs check out/work/daybreak568
js tools/crossfire-check.mjs
js tools/afterlight-check.mjs
```

Use [write](tools/daybreak-views.mjs) instead of check only with a new directory directly under `out/work`. The trial requires both the import and the trial argument. Do not preload it in the other commands. Numeric marks are night steps, c18 is 18 steps after contact, and d100 and d147 are dawn steps.

### Job 658 receipts

MEASURED: each row is one pass over the same 16 display schedules. These are chosen tests of the three endings, not a player's odds of survival. Two schedules that had credited a short Enter press no longer did so. Neither the recorder release boundary nor the duration of its interruption changed.

| Driver | First-night steps | Rules callbacks | Escaped | Caught | Chained |
| --- | ---: | ---: | ---: | ---: | ---: |
| Current game | 605,191 | 40,361 | 8 | 7 | 1 |
| Isolated J6 trial | 580,681 | 38,727 | 6 | 9 | 1 |

MEASURED: 65 sequential starts in the monitor array from 09:21:15 to 09:56:28 MT through the status tick. Of those, 63 exited zero. Total 1,684 monitor seconds. Lowest free sample 2,118,484 KiB. No overrun. Stop at twice the estimate or the 2,101,248 KiB reserve. SHA-256 of the first 65 monitor lines with LF: `1d466bc0380a96cd98d877a834ae77aafb44982adfc76794c0542ba429d26fde`.

- 41 one-minute estimates, 396 s total.
- 17 two-minute estimates, 454 s total.
- Two three-minute estimates, 124 s total.
- One four-minute estimate, 146 s.
- Four five-minute estimates, 564 s total.
- Excluded from results, included in times: body1 (6 s) and tape811 (4 s) failed, compare4 (6 s) was exploratory. R809 passed in 54 s. The R810 control (prior810, 82 s) ran through a separate pipeline and is not in those 65 lines or totals.

MEASURED: full current-game checks took 144, 140 and 146 s. The two pre-tick trial checks took 136 and 144 s. The picture build and separate comparison with the four delivered files took 62 s each. After the tick: fetch and fast-forward check 2 s, isolated trial repeat 136 s (four minutes estimated, lowest sample 2,118,480 KiB), updated kit read and syntax, gate and RGB checks 2 s each. All exited zero.

MEASURED: SHA-256 for the eight tools, the two ordered arrays printed on each Daybreak line, and each delivered JPG decoded to 8,064,000 bytes with Sharp (remove alpha, raw RGB). [Encoded file sizes and hashes](kit/PROGRESS.md#latest-pictures) are separate. Sharing changed the encoding, not the decoded image.

```text
a6b42d6fb20fb876f8dba2fc660c244d933a92120260343533cfb9884a7398ba  tools/crossfire-run.mjs
f590715c33d183ecc4f8ebad693103179f376dcbd69b745034d8a9416e7087ca  tools/crossfire-depth.mjs
6df41bf81db364230d4aa1279e568a88f7801454275911725951a4f2563a6ba0  tools/crossfire-views.mjs
3d9a35ab9df435499ed33c5c467cda693c26db687629233466d82c9f2f4c49ff  tools/daybreak-tape.mjs
0d257264f18f02f4fb7083964ff0939c143535624883ac60ad5f568eedc49cb1  tools/daybreak-check.mjs
b41d507591fa312d3d4fcd9988e7df9a692ccfd5c20bb7e878d673c6c78e17d3  tools/daybreak-trial.mjs
9e14f15294ae7ed406038667aecf0d4d6a1bdbb4a17e577e13aba6febdcc0643  tools/daybreak-depth.mjs
6bb7842df32ac2c88b54e02f0067a5887e3855464962d178d6524ef4964df233  tools/daybreak-views.mjs
89d704f79aa0196bc67e72e9e9dcdb0f5897eee26788afcd7a55ea03c93b111c  game result stamps
299888a8d726954d4e0d92437a9edbe8417a0621fe41d5e752c22aa9daa4e8e1  game controls
b189daf6c40f4415b0504879bba7b164b79485b66dec3d069a2f3b08fd2254ed  trial result stamps
17c605b97c5cdfec8da1ebef8bf54065f9f249f865375ff50a6c7699863ea658  trial controls
d22e7881a23ecdab7a812db451b21637dc06cf3fbdd4aed69fb4883ae0b02ce9  1806 RGB
0a670e95afc4515d96353fd6a7a251f3eb1c98bdd3f7921c03bfb8e37ff36f3d  1807 RGB
b550849fa9113131458db343b5173ebe388877b99844c54ded3b8c938abe1fb9  1808 RGB
702654c5e9fbe2351ba9096d268d73a4ade0b2aa78413b5f9ec272818531be29  1809 RGB
```

MEASURED: [Preview 06](kit/mail/lead-991-night.md#preview-06) still matches the original file. It is a different night, silent, with flashes at 13–14.5 s. No new film render.

R812: [test both hands with the live clock](kit/PROGRESS.md#session-log). Let [Clock.feed](src/core/time.js) determine the actual steps in the [XR loop](src/xr/index.js#L260-L314). Compare like-for-like finger positions and include a bounded stall. Keep the trial out of the playable game until the timing and lit checks are complete.

## R812

MEASURED: the same short Enter press led to an escape at 6 AM or a Lamplighter catch at 4:17 AM. The difference was one redraw while the finger was still on 9. It happened with either hand. The [separate correction](tools/daybreak-trial.mjs) rejected the short press in both cases and still accepted a full one. The playable game has not changed.

### One redraw on the Armour hall keypad

MEASURED: [the test](tools/pendulum-run.mjs) passes elapsed seconds to the [installed XR loop](src/xr/index.js#L260-L314), as [the browser does](src/main.js#L378-L383). The [game clock](src/core/time.js) chooses how many steps to take. The test hold stays off. Two simulated controllers, not a headset, supply the sticks and hand poses. Seed 425, the original five-second wait under the trolley and the mounted panels from R811. Outside the panel windows the recording groups unchanged inputs, not moving poses. Each group is shorter than the clock's one-second limit.

MEASURED: [the recording](tools/pendulum-tape.mjs) uses 720 ticks per second and starts one tick past the boundary. Each body step consumes 12 ticks. The intervals at the two panels are 10, 8 or 6 ticks. The test adds up the elapsed ticks independently and checks steps, time carried forward and interpolation on every call. The counts here are for a single uninterrupted visit, including refreshes that take no body step. A catch ends the route before the recorder.

| Synthetic refresh | Keypad draws / zero-step | Recorder draws / zero-step | Carry in ticks, in order of first occurrence |
| --- | ---: | ---: | --- |
| 72 Hz | 540 / 90 | 744 / 124 | 11, 9, 7, 5, 3, 1 |
| 90 Hz | 675 / 225 | 930 / 310 | 9, 5, 1 |
| 120 Hz | 900 / 450 | 1,240 / 620 | 7, 1 |

MEASURED: in the 72 Hz pair the clock starts the gap at step 25395. In `nine15` the next draw comes 180 ticks later (250 ms). The clock takes 15 steps and carries one tick. In `nine14` a draw after 170 ticks takes 14 steps and carries three ticks. Ten ticks later the clock takes one step and has the same one tick left. There are 523 versus 524 keypad draws and 87 zero-step draws in each. The per-step controller recording, fingertip positions and movement agree through the shared part of the night.

- At 25409 the extra redraw moves the ring to Enter. Without that draw [the current input test](src/xr/fix.js#L916) still accepts 9 at 25410, even though three seconds are already complete.
- At 25410 the two eye views have identical masks, depths and inspection colours. In both, the finger is on 9 and the ring is on Enter. The request to advance the repair differs. Taking a new picture at 25409 just to inspect the longer gap would erase the fault.
- At 25411 one count is 13/16 and the other 12/16. At 25497 the extra count has turned the signal green. Without it the panel stays at 15/16. The guard is spotted at 515 s and caught at 515.5 s, step 30931.

MEASURED: [the independent count](tools/pendulum-check.mjs) checks the physical key at each quarter-second update. These are the counts for 1, 5, 9 and Enter in that order. A matching total alone would miss the error on key 1.

| Recording | Current game | Isolated trial | Effect |
| --- | --- | --- | --- |
| Short, no gap at any of the three rates, or one early redraw on 1 or 9 | 4 / 4 / 4 / 3 | 4 / 4 / 4 / 3 | Alarm stays on |
| Short, 250 ms gap on 1 | 5 / 3 / 4 / 3 | 4 / 4 / 4 / 3 | Same ending, wrong split in game |
| Short, 250 ms gap on 9 | 4 / 4 / 5 / 3 | 4 / 4 / 4 / 3 | Game clears at 424.5 s, trial keeps alarm on |
| Full, 250 ms gap on 9 | 4 / 4 / 5 / 3 | 4 / 4 / 4 / 4 | Game clears at 424.5 s, trial at 424.75 s |
| Full, uninterrupted at all three rates | 4 / 4 / 4 / 4 | 4 / 4 / 4 / 4 | Both clear at 424.75 s |

### Tracking and the catch

MEASURED: lifting the finger or withholding just its grip pose for 15 steps prevented credit at 25455. Both repairs finished at 425 s. Withholding the pose on just one zero-step refresh did not alter the full press. On Restart, 31 credits left the doors chained, 32 restored the cameras at 541.5 s. A one-second lift and a one-second tracking gap both kept 16 credits, resumed at 32325 and finished at 542.5 s. The checks include the alarm and repair events, the chain, the title report and a fresh trigger into seed 426. Leaving XR restored keyboard and mouse control.

MEASURED: [the stereo replay](tools/pendulum-views.mjs) samples six pinned right-hand runs. There are 12 printed pairs, 12 comparison pairs and 360 ray checks. The first three pictures magnify the same 160 × 160 area in each eye four times. The fourth uses both complete 640 × 640 views. These are geometry checks, not game lighting or headset captures.

- 1810: at 25497 the green signal covers 512/517 samples (left/right) after the gap, zero in both eyes after the extra redraw.
- 1811 and 1812: at 25455 and 32265, losing the grip moves the drawn fingertip by 52.265139 mm compared with tracking, but the game correctly rejects contact. With tracking the drawn tip and contact point are 0.352768 mm apart. Values rounded.
- 1813: the Lamplighter's head lies beyond the right edge of both views from contact through +3. The first head samples at +4 are 165/1,778 and the bulb has 0/833. At +17 the head has 32,916/32,752. The camera was not redirected.

UNKNOWN: actual frequency of a stall, player warning time, legibility in museum light, Quest performance and comfort. The stored tip has two different positions at the zero-step start of Night 2 for a given hand, but just one after 15 steps. A stored position is not evidence that the player sees it.

### Reproduce the clock test

From the repo root with Node 20.20.2, serially:

```sh
set -e
js() { node --max-old-space-size=3900 "$@"; }
js tools/pendulum-tape.mjs
js tools/pendulum-check.mjs
js --import ./tools/daybreak-trial.mjs tools/pendulum-check.mjs trial
js tools/pendulum-views.mjs probe
js tools/pendulum-views.mjs labels
js tools/pendulum-views.mjs check out/work/pendulum569
```

Append `nine14 nine15` to either check script invocation for the decisive pair only. The trial requires both the preload and the trial argument in its own process. The pictures use the unmodified game. To make a new copy, use `write` instead of `check` with a new directory directly under `out/work`. Do not overwrite the delivered files.

### Job 659 receipts

MEASURED: 18 recordings per working hand per version. Recorded outcomes are selected cases, not survival odds. The largest difference between corresponding tip positions across hand assignments was 4.291536015443853e-9 m. Only the two short presses with the full gap on 9 changed the ending.

| Version | Night 1 steps | Rules callbacks | XR frame calls incl. transitions | Escaped | Caught | Chained |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Current game | 1,407,636 | 93,876 | 100,306 | 22 | 12 | 2 |
| Isolated trial | 1,383,126 | 92,242 | 97,930 | 20 | 14 | 2 |

MEASURED: through the status tick, 40 monitored starts from 10:06:40 to 10:34:35 MT. Total 1,208 monitor seconds. Lowest sample 2,117,540 KiB. No overrun. Stop at twice the estimate or 2,101,248 KiB. SHA-256 of the first 40 monitor lines with LF: `9040fd3b2dcbb0328f0a75ff80ac613eab81a56c8fa2f2d5660f72690198350b`.

- One-minute estimates: 30 starts, 108 s in total. Only `rulesA` failed (2 s, syntax error in the temporary reader, excluded from results). The corrected reader passed.
- Two-minute estimates: four starts, 224 s. Three-minute estimates: three starts, 224 s including 84 s each for the write and fresh comparison after sharing.
- Four-minute estimate: 98 s for the stereo probe. Six-minute estimates: 276 s for the game and 278 s for the isolated trial.

MEASURED: after the status tick, the fetch and fast-forward check took 2 s with a one-minute estimate. The two-hand `nine14 nine15` repeats took 38 s in the game and 30 s in the trial, two minutes estimated for each. All eight result lines matched the original full runs exactly. Lowest free sample on those three jobs: 2,117,504 KiB.

MEASURED: across both versions of that right-hand pair, the common input through step 30931, the 450 pairs of local and world key positions and the movement before the end of the shared path have the same respective SHA-256 values. The longer escape's actual input after the catch point is not part of this comparison.

```text
b4585c72a290c92534d045468a794e4b9b9fbc0569acee7f19fe4a9982b43be4  controller input through 30931
8c0d0516acaa980bebf44cb2943b973bd010a5f278a006be2a8614eb165b090d  panel fingertips
aa8bfcc3c8ba937a400c69d95ba778a9af6dfdba96ceb184627d22a22eced278  movement, excluding the use flag
```

MEASURED: SHA-256 of the scripts, ordered result, control and schedule arrays, and decoded RGB of the four delivered files. Each JPEG matched the replay after decoding. [Encoded hashes and sizes](kit/PROGRESS.md#latest-pictures) are separate.

```text
0d44c81d223b3caca17c5f871a95435f5c877b11bd4245b8e9d255702b08f31a  tools/pendulum-check.mjs
6c29d4df5c0232a714c15e9cde9ba0b0719a16a4c85fc5a5ff38d8ebae215e41  tools/pendulum-run.mjs
b48022c5f8611122bf58dda1e478dbfe7499334de31d7fc89a90868718b095c7  tools/pendulum-tape.mjs
8bcb65fb1510cd2304dd73082bdd6e4580a02dad3cb3f6df9e554c2cd89a1e95  tools/pendulum-views.mjs
7646c5a060b5e980486c4bfa47fca68ef63ef2155b53a042e15db6be172d01c0  game results
b8e768e5601599c282949af2a494ca9656fd1517c1a5708322f0c3a8f496269a  trial results
4d260b614299cc1746b13cab1e3978523096ed322210a6cb771c340ebee3be92  controls, both
c6c758d6bd0545d9356bdb59c5d9c94f5eb388cc12b79503e0e048a262fefe51  schedules, both
d6b7e74ad35d119097ec5b7e3c0b8c0c304c45e3a2ea5c67509c706a2841ee9a  1810 RGB
e9cdad672fe9b79c366216cdd34b3abb84e100e31cd9c43d0c759a1a41847596  1811 RGB
5cadfda934ac88b14c0ffbe9264097f7e2c339268b803cf6c52af11efd82c623  1812 RGB
f4485fdac6851c473a3c41b18f26e184ffc217acf0402621eb73f6b18e642a25  1813 RGB
```

MEASURED: [Preview 06](kit/mail/lead-991-night.md#preview-06) still matches the original. It is a different night, silent with flashes at 13–14.5 s. No new film render.

R813: [check the first visible hands after the title](kit/PROGRESS.md#session-log). Keep the two cached tip positions separate from the actual geometry, contact test and visibility in each eye. Give signed-out Quest access and lit checks priority when safe.

## R813

MEASURED: after escape, a chained dawn or a Lamplighter catch, the gloves and flashlight started the next night in the same places as in a fresh game with the same inputs. The last repair sample from Night 1 was still in memory. It did not pull a glove across the museum or press a button. No change to the playable game.

### Two different clocks for the hands

MEASURED: the [XR loop](src/xr/index.js#L289-L318) reads the controllers on a redraw, but the [repair code](src/xr/fix.js#L890-L916) samples contact on a body step. The [gloves](src/xr/hands.js#L367-L379) can therefore follow a moving controller between steps. A comparison that used only the repair code's last fingertip would report a jump, even when the mesh followed the current hand.

MEASURED: [the replay](tools/firstbell-run.mjs) takes the R812 recordings through the report on seed 425. It replaces only the last three packets: one second at the title, the new trigger pull and its release. The clean control starts directly on seed 426, without a previous session or report. There are two choices of working hand and two recordings for each choice: hands low with the physical left trigger, or both hands moving with the physical right trigger. The working glove is the one without the flashlight. Hand labels on the pictures refer to physical sides.

MEASURED: the clock starts one tick into a body step. At 720 ticks per second, a step costs 12 ticks. The trigger has zero elapsed time. The next 24 redraws are spaced ten ticks apart, a synthetic 72 Hz. The clock, not the test, advances 20 body steps. These are the seven times inspected in stereo. Fade values are the game's black overlay opacity, rounded. The depth pictures omit that overlay.

| Moment | Steps into new night | New steps on this draw | Black opacity | What the repair code holds after a restart |
| --- | ---: | ---: | ---: | --- |
| Last report | Not started | 30 low, 1 moving, at title | 0 | Last Night 1 sample |
| Trigger down | 0 | 0 | 1 | Last Night 1 sample |
| Release, redraw 1 | 0 | 0 | 0.953704 | Last Night 1 sample |
| Redraw 2 | 1 | 1 | 0.907407 | First Night 2 sample |
| Redraw 18 | 15 | 1 | 0.166667 | Current sample |
| Redraw 19 | 15 | 0 | 0.120370 | Redraw 18 sample |
| Redraw 22 | 18 | 1 | 0 | Current sample |

MEASURED: with the left working hand low, the stored point was 2.835250 m from the current open-finger target on trigger and release after either dawn, and 20.825329 m away after the catch. With the right working hand raised after the catch, the distances were 20.490212 m and 20.490626 m. These are distances between two records, not distances travelled by the glove. At the first body step, contact and current target agreed to within 0.0000001 m. No part of any of the 12 repairs was in use, pressed or held.

MEASURED: on redraws 7, 13 and 19 the body took no step. The moving target was 7.957612, 7.957675 and 7.957591 mm from the last contact sample respectively. The stationary target stayed put. The open glove's drawn fingertip was 0.352492 mm from the target. Pulling the working trigger curled the index finger 91.847492 mm away from its open target, on the fully black draw only. The first release opened it again without a body step.

### Checking both eyes

MEASURED: [the comparison](tools/firstbell-check.mjs) matched 12 restarts to four fresh starts. Each stored 26 poses. For a given input, the deformed vertices of both gloves, flashlight placement, beam position and aim, controller inputs and new-night steps matched the fresh control. The first-night reports differed as expected: three repairs and escape, two and the doors chained, or one and a catch at 4:17 AM. The two dawn recordings end at step 43186 and the catch at 30931.

MEASURED: [the depth check](tools/firstbell-depth.mjs) uses the two cameras from the same draw, 63 mm apart, 640 × 640 per eye. It checks the mirrored triangle order, the flashlight instance against its lens and aim, each object alone, and the nearest surfaces with the room present. With the hand low, every vertex of the working glove was below the bottom plane of each eye. The desk was not the cause. With the hand raised, each eye had samples of both gloves and the flashlight. At redraws 18 and 19 the eye matrices matched. The three meshes and both eye masks changed with moving hands, not with still hands.

MEASURED: the bare test page does not parse inline styles. This gave a nonnumeric opacity on the first title only, with the dark sphere hidden. Four more fresh starts read the actual inline opacity declaration. It was 0. All other recorded fields and steps matched. These four extra controls are outside the totals for the 16 main recordings.

UNKNOWN: final appearance in museum light, text or glass over the hands, hardware tracking, frame pacing and comfort on Quest. The test does not clear the R812 keypad fault, the earlier held-input cases, or the carried-mug problem at the report. Do not reset a controller or change the title fade on this evidence.
