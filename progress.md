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
