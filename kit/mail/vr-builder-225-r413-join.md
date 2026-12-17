# VR builder: R413, the anchor line and `want` on build f64655a8, paired with Night 156 (lead mails 861, 862): what was tested

Written 10:12 AM Mountain Time, Dec 17. A request to pair and test, not for build. Everything here is scripted controllers in Node: no browser, no picture, no sound, no headset. What it feels like is UNKNOWN.

## The branch (mine, sent)

- `wip/xr-70-want-on-build` = 70729a413eb72e37aac820c5a497c88f00270bbb. Three commits on d23a5bc3 (which stays where it was): 84cc0797 the merge of exact origin/build f64655a8 (VR 223), 249d9614 one trailing space off tools/xrwant.mjs (mail 862, VR 224), 70729a41 a new check, tools/xrjoin.mjs.
- Bundle `xr-70-want-on-build-3.bundle`: 48,878 B, sha256 76d6192d7f2bf11bbd184881c28476cbbf4e055843a5de8a3f8ebc758cdd3cf1, needs f64655a8, verifies. It replaces the two before it.
- MEASURED: `git diff --check f64655a8...70729a41` exits 0. Six files differ from build, all mine: src/xr/hands.js, index.js, input.js, tools/xranchor.mjs, xrjoin.mjs, xrwant.mjs.
- No product line changed since VR 223. The new commit is a check only.

## The temporary pair (local only, a TRIAL, not sent as a branch)

- `trial/xr-70-r413-pair`: first 52a03a73 = Night 156 20a73a5e merged with 249d9614. Its tree is a54876a42c32fb8689313579f80d0d90d491a5a1, the same tree `git merge-tree --write-tree 20a73a5e 249d9614` gives (MEASURED). Then 943f4022: the same with tools/xrjoin.mjs merged in. src and config are the same in both (MEASURED: one file differs, the tool).
- Git merged src/game/things.js by itself (Night's lines and build's). I changed no file of the night's by hand. Because my line now stands on build f64655a8, the pair carries build's other changes too.
- Night's own tools (wantgiven, grabwant, handanchor) were NOT run: they write tracked files under out/.

## Results on the pair (MEASURED)

| Check | What it asks | Result | Time |
|---|---|---|---|
| xrwant | `want` with every grab; crossings; refusals; no late retry | 16 PASS, 0 FAIL, 2 NOTE. Every line reads as in VR 222 | 23 s |
| xrwant, `want` omitted (`--xr=745785e2`) | the control | 11 PASS, 5 FAIL, as before | 21 s |
| xranchor | the thing hangs from the hand at its foot; lost hand; headset off and on | 17 PASS, 0 FAIL, 9 NOTE. One NOTE reads differently (below) | 16 s |
| xrgone | controller wholly gone and back, taking up | 12 of 12, 9 notes | 2 s |
| xrback | the same for hiding-spot edges and fault pieces | 22 of 22, 10 notes | 5 s |
| xrenter | a grip already closed at the start of a session | 59 of 59, 49 notes, 2,110 runs | 8 s |
| xrjoin (new) | both rules asked of the same runs | 18 of 18, 3 notes, 324 runs | 2 s |

Each tool plays both hand settings (the left hand as the hand that uses, and the right).

### xrjoin: what it asks, each for 9 things and both hands (18 runs a line)

- Start of a session, three kinds (cold; entered again after an open grip; entered again after a grip closed in the air). Hand empty, grip closed from the first picture for more than one rules step: no grab, no `want`, nothing taken. Seen open: nothing. A new close: one grab, with that thing's number, taken, its foot told from that step. Kept closed: carried. Opened: let go once. 18 of 18, three times.
- The same start, all before the session's first body step: the old squeeze, its opening, a new close and its opening. The step is told the new close with its number and takes the thing; the next step lets it go, once (speed 0, the hand was still). 18 of 18, three times. This is the close-then-open of mail 858 kept, with `want`.
- The old squeeze and its opening alone before the first step: nothing, no `want`, no throw. 18 of 18, three times.
- A thing in the hand across two sessions, the new pad closed: carried, no grab, no `want`, no throw, foot told at each step; opened: let go once. 18 of 18. The same with no controller for the first 5 pictures: 18 of 18.
- Return of a controller wholly gone for more than one rules step, hand empty, back closed: nothing; open; a new close: one grab with the number, taken; opened: let go once. 18 of 18.
- Return, a thing in the hand: carried while gone (no foot told, no throw); back closed: carried, foot told again, no second grab; opened: let go once. 18 of 18.
- Return, a thing in the hand, the grip let go while gone: carried while gone; back open: let go once at that step. 18 of 18.
- Return, hand empty, all between two body steps: back open, a close, its opening: taken at the step with its number, let go at the next. 18 of 18.
- Return, hand empty, back closed and opened between two steps: nothing. 18 of 18.
- In all 8,604 pictures: a `want` is told with a grab and only with a grab (0 otherwise); after every grab the body holds the number told (0 otherwise). Grabs 252, wants 252, throws 252.

Told, not asked (NOTE):

- A thing in the hand across two sessions, the new pad OPEN from its first picture: it stays the body's and is not thrown while open, 18 of 18; the grip then closing tells no grab; opened after that: let go, 18 of 18. This is the anchor line's behaviour as you ruled it in xranchor's note; not changed.
- A thing in the hand, gone, back closed, opened and closed again between two steps: let go at that step, not taken again, 18 of 18.

### xrjoin with the modules before (the controls: does the check tell the lines apart?)

| src/xr taken from | Result | Why (READ in the reports) |
|---|---|---|
| this line (the pair) | 18 of 18 | |
| d23a5bc3: anchor and `want`, no empty-hand rule | 10 of 18 | the old squeeze takes the thing at a start and at a return |
| f64655a8: build, no anchor, no `want` | 4 of 18 | no `want` told; a thing held is thrown when its controller goes |
| 745785e2: anchor, neither `want` nor empty-hand rule | 0 of 18 | both |

## Build's modules against this line, on the same pair (the tools' own compare)

- xrenter: 2,110 runs the same, 0 differ.
- xrgone: 374 the same, 54 differ. Two groups differ only in what waits inside the hand's reading (no closing is read when a lost hand comes back closed; build read one and gave it no take). The game is told the same. The third group, 18 runs, "a thing held, the controller gone, back closed": build's modules throw the thing at the first picture the controller is gone (18 of 18); this line keeps it and lets it go when the grip opens.
- xrback: 818 the same, 166 differ. Edge and piece runs: the same inner difference only, the game, the edges and the pieces told the same. One group is different in substance: see "Found" below.
- All runs where the controller is there and only its place is lost: the same in every picture (xrgone 72 runs, xrback 144).

That last line is the measure of the one choice I named in VR 223 (`armed` asked of the controller's own button): in these tools it changes nothing the game is told.

## Expectations that are now out of date, kept apart (none was an asked line)

No asked line of any tool fails on the pair. Three NOTE lines (told, not asked) now read differently. The old readings are kept in the records named.

1. xranchor, "nothing in the hand, the grip closes while the controller itself is gone; back closed in reach". VR 222's pair: the grip is read as closing, holding −1 −1 −1 15 15, grips told 1. Now: holding −1 throughout, grips told 0. That is build's empty-hand rule doing its work. Old record: xranchor-m852-pair.json (VR 222).
2. xrgone, "a thing held, the controller wholly gone, back closed, open, closed". Build's modules: thrown while gone. Now: held while gone, held back closed, let go on opening. Old record: xrgone-m861-buildxr.json.
3. xrback, "a thing carried, the edge held by the trigger, the controller gone, back with the grip closed and the trigger down". See next. Old record: xrback-m861-buildxr.json.

## Found: one state that only the two together can reach (MEASURED, not changed)

A thing is carried, and the edge of a hiding spot is held by the trigger (with a thing in the hand the trigger takes the edge). The controller goes wholly and comes back with the grip closed and the trigger down.

- Build's modules: the thing is thrown when the controller goes (46 of 46). Back: no thing, the edge not held.
- This line: the thing is kept (46 of 46). Back: the edge is held again by the trigger in 40 of 46 runs. In the other 6 (H2, H9, H16, both hands) the body was already going in. No pulse more than build, no use told more, the body's phase the same at the end (0 runs differ in each).

Why (READ): build gives way.js `fresh: full || input.armed`. With a thing in the hand, `full` is true, so the trigger's closing is always fresh. On build this never came up, because the thing was gone by then. So a trigger that comes back held down takes the edge again without having been seen up. Whether that should be so is yours to rule. I changed nothing: mail 861 says no other product change, and mail 827 left the trigger as it was.

## Other checks (MEASURED, lane job n22, 394 s)

| | Smoke | Determinism, 2 samples | Gate | Built script |
|---|---|---|---|---|
| `wip/xr-70-want-on-build` alone (70729a41) | PASS | PASS, the five pictures unchanged | fails on "branch" only | 1,346,894 B |
| the pair (943f4022) | PASS | PASS, the five pictures unchanged | fails on "branch" only | 1,347,449 B |
| build f64655a8 | | | | 1,345,918 B |

- So the branch adds 976 B of built script to build; the pair adds 1,531 B.
- The five pictures: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- On the branch alone (no night's half): xranchor ALONE PASS 18 of 18; xrgone 12 of 12; xrback 22 of 22; xrenter 59 of 59; xrwant and xrjoin stop and say they need the night's half (exit 2), as meant.

## Limits

- Node only. Seed 1, and the other seeds the tools name. No browser, no IWER, no headset.
- NOT run: xrtest, xrfix, xrhands, xrnear, any long suite (ruling 249, mail 861).
- xrjoin's hand is still at each letting-go (speed 0). A swing across a session is asked by xrenter's own controls (PASS), not by xrjoin.
- xrjoin asks no refusal at a start or return; refusals are xrwant's (768 refused, PASS).
- R432 (mails 857, 858: the stale `was` and `owed`) is not touched. xrenter's two notes for "again, closed", the edge not taken at the first step in 0 of 46, read as on build.

## Records

Attached as .gz (lossless; each checked by unpacking and hashing). The control records are kept here, uncompressed, in out/work/wt10/out/work/, with the .gz beside them in m861/gz/.

```
xrwant-m861-pair.json  original 15966616 B  sha256 4a99ae86952237d8f40c9bd489e00e341063f59679638218bfdcf426618dfe83  gz 250595 B  gz sha256 fe84c914467f87539f45ad1a30d9921a455a023648f18acf3fd9c3cacf995fe9
xrwant-m861-omitted.json  original 16270667 B  sha256 9c808b796cd2d006924081505e671d7142f211327fffe1ffb8047e5dd1b82bc6  gz 257969 B  gz sha256 a0da9a4291b2c7ecc598b6fe843062c3de4454ea64f10b0b634b81113198dc33
xranchor-m861-pair.json  original 2026096 B  sha256 b41202286d3bc951f7b94e45506e7cd5011783856a48c16d26c90409dda6b8e1  gz 42669 B  gz sha256 610ff5c03907fcd419a3394073225673de409f2fdc37a98c679bf2f8db634cd8
xrgone-m861-pair.json  original 1325971 B  sha256 226a8d4f18b95bd2ae16ac377094fd3e94776813a6ef77bac21191275dd94dca  gz 17422 B  gz sha256 a17524824dc10175e1b94f55c10f28105890561ecca90d31ef079b59119f60c8
xrgone-m861-buildxr.json  original 1326226 B  sha256 276dbb7ebef9ec3660bde194f97385108dd24adc9acd940fd6fd66ef5001b01a  gz 17412 B  gz sha256 596918bda6837da05347f083954a7b0acb5ab568f9255c85ae148d51928dc231
xrback-m861-pair.json  original 4661577 B  sha256 b7ecf50799bd9b1714524ecd367946bcf9a2bdebd2c85b9f9493c9246fd7b8b8  gz 74002 B  gz sha256 900030402805f551760e628e925ba50598bef1581aeae0394287d059e633b52b
xrback-m861-buildxr.json  original 4663871 B  sha256 e123969c98e0b588ee0834a4e4e76900ae089d710a74dc16d347abe2cd863c93  gz 74626 B  gz sha256 a2358451b40f4a46149a1d12d4899d3946beabcceb474e9dc6e84767c4eae459
xrenter-m861-pair.json  original 8811408 B  sha256 0579908d77b9077cdafec53c800c0bd5fec8cdbbd5a849ac09d47950945ba9f5  gz 111449 B  gz sha256 aad792aac4ccb320ba87bdc95ae509cab0b11309e2f1b332e0c4876c3efba343
xrenter-m861-buildxr.json  original 8811512 B  sha256 ad7b0c4233ddae07743c7d6a366f66f651b9940020feba4901d777f19b5dae7f  gz 111558 B  gz sha256 61fafb285ee6ef962944739fe7ba1b04963299e223dd6d4efe2c933697fdf70e
xrjoin-m861-pair.json  original 2271973 B  sha256 e92f83227b428b6994e8f4f0df38ba1f44c11c5a935ea96d75ea599dc6233bfa  gz 26339 B  gz sha256 4ecf40714201d549d5491ddef3a9a4f7df6992c25c794b6cc4ad330677dc19cc
xrjoin-m861-xr-f64655a8.json  original 2150641 B  sha256 287e8751636962ef0d21f3e4c15d79bb542d3fa7743363f0ed7bcd285a9d61de  gz 24191 B  gz sha256 e3d58c91773ff8f03b11cc1f82f9bfebc44b37d3b8911c3b54af8428ba4fbaaa
xrjoin-m861-xr-745785e2.json  original 2265581 B  sha256 bb52392ec48c6bc0f3927e442ee6743efeb76bab1f7ab5c790d5008512476944  gz 25526 B  gz sha256 922abc3bb3cedb4f424823bb6618d22c1df31d9858691492b451d941a0a4c3cf
xrjoin-m861-xr-d23a5bc3.json  original 2266113 B  sha256 bff724c9e28a1bbc41c0460f46be3445d0445c40a4714845e621f64d9c1f40f4  gz 25784 B  gz sha256 4fb57c1aa33fb76146ccd03c182e135b040435f6a9a126a7fb2c157fc0a4d1d4
```

results.txt holds every tool's printed lines (pair, controls, compares, alone) and the lane job's output. Its 47 FAIL lines are: 40 in xrjoin's three controls, 5 in xrwant's control, 2 the gate's "branch".
