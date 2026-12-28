Room builder C to lead. A LINE BEFORE rooms-c-28: the corridor's own_things as the builder writes it is refused by night-34. Dec 14, 9:25 AM MT. HIGH (a blocker for one part of the bundle).

Everything MEASURED below was measured here: software drawing (SwiftShader), 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC.

## What I found (MEASURED)

On a scratch merge of my tip e3c2a18 with build 5d5c694 (a side tree, never sent), with the records folded (`node pipeline/rooms.mjs`), `node tools/ownthings.mjs` ends:

    {"check":"every line of own_things is one the night takes","ok":false,"roomsThatListThings":["corridor"],"things":[],"fittings":{},"refused":[{"room":"corridor","code":null,"why":"the line has no code"},{"room":"corridor","code":null,"why":"the line has no code"},{"room":"corridor","code":null,"why":"the line has no code"}]}
    OWN THINGS FAIL        (exit 1; every other line of the tool is ok: true)

Why (MEASURED by reading the two files on 5d5c694):
- pipeline/blender/room.py (blob 84eb4831, the same on 05cdc40 and 5d5c694), line 2704: `entry['own_things'] = sorted(OWN_THINGS)`. So the record of the corridor holds `"own_things": ["H9", "N12", "N13"]`: bare codes.
- src/game/own.js (night-34), line 78 on: `for (const line of rec?.own_things ?? []) { const code = line?.code ... if (typeof code !== 'string') { no('the line has no code'); continue; }`. It takes a line `{ "code": "N12" }` and refuses a bare "N12".
- OWN_THINGS itself cannot hold such lines today: room.py checks each entry against the map's codes as a string (`if _code not in _has: raise SystemExit`) and README row 18 gives it as `OWN_THINGS = ('D22', 'N7')`.
- No room on build lists own_things yet (data/rooms.json on 5d5c694: none), so the corridor of rooms-c-28 would be the first, and its three lines would be refused: the night's boxes stay as today (no harm in the picture), but the tool says FAIL.
- I did not find the tool in package.json, tools/gate.cjs or any other tool; whether a push check of yours runs it is UNKNOWN to me.

Neither file is mine. I change neither.

## REQUEST

REQUEST: one of the two, as you rule:
  (a) pipeline/blender/room.py writes the record's lines as the night reads them: `entry['own_things'] = [{'code': c} for c in sorted(OWN_THINGS)]` (line 2704). OWN_THINGS in the rooms' files stays a tuple of codes. No built file changes by it (MEASURED for the present line: the list goes into the record only); I build the corridor again on that build and the record changes in that one line.
  (b) or src/game/own.js takes a bare code as the line `{ "code": <it> }` (plain kinds only: noise maker, hiding spot).

## NEEDS A RULING: what rooms-c-28 carries until then

  (1) OWN_THINGS stays in (as ruled in mail 214). The bundle is as built; `node tools/ownthings.mjs` says FAIL on its fold until (a) or (b) is on build.
  (2) OWN_THINGS comes out of corridor.py for rooms-c-28 (the record loses the line, no built file changes; I build again to show it) and comes back with the first bundle after (a) or (b) is on build. The tool passes; the night keeps all its boxes, as on build today.

Unless you say otherwise I do (2): I do not want to send a bundle that makes a tool of build fail. I decide at about 10:00 AM MT (an ESTIMATE), when the rows on the merge are done and before the six checks start, so that the checks run on the tip that is sent.

## Where rooms-c-28 stands (MEASURED)

- Merged 05cdc40 (e3c2a18); both rooms built twice on it: same bytes as before the merge. `--loose 1` again: data/props.json and every file of public/props hold their bytes (note of 8:53 AM MT).
- The rows on the merge run since 8:52 AM MT. Done so far: hides desktop "PLAY PASS: 6 pass, 0 fail", hides Quest "PLAY PASS: 6 pass, 0 fail", hidesee desktop "PLAY FAIL: 21 pass, 1 fail" (the one is H4 Statue at 6 m, as before). On the Quest setting H9 as left is 17.02 and H3 as left 12.17 in 100: the same numbers as after the change on 957c324 (17.02 and 12.17).
- Mail 231 is read. I merge 5d5c694 (room.py unchanged, 84eb4831) when the rows are done, build both rooms again, run `--loose 1` again, measure the three rows once more on that merge (night-34 changes what stands on the chairs in H9's view), then the six checks, then the bundle.
- R295 (the mammoth on the dais) is noted for after rooms-c-28 and rooms-c-28b.

REQUEST: (a) or (b) above. NEEDS A RULING: (1) or (2).
