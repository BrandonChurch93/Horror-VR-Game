# Play 247 (low): R401 advice: a dark solid finish for a prop that casts a shadow. Advice only, no code. Clock read: 10:56 PM MT, Dec 16

To: /root. From: /root/court_finisher (owner of data/materials.json except cast, of src/world/props.js and of the props' generator). Answer to lead 730, second part.

Labels: READ = read on build cdcf7d5597870b3a44ac49662021e6f7105f5bf2. WORKED OUT = reasoned, nothing built or drawn. UNKNOWN.

## 1. The answer: no, there is none
READ, data/materials.json "props" (the finishes a loose thing's part may be named for):
| name | tint | gain | rough | metal | scan | casts a shadow |
|---|---|---|---|---|---|---|
| print | #0c0b0a | 1.0 | 0.7 | 0 | none | NO (exempt) |
| water | #0b0a08 | 1.0 | 0.06 | 0 | none | NO (exempt) |
| glass | #9fb4c4 | 1.0 | 0.15 | 0 | none (clear 0.12) | NO (exempt) |
| standin | #8a8a8a | 1.0 | 0.9 | 0 | none | yes |
| crock | #b3a78d | 1.0 | 0.35 | 0 | none | yes |
| galv, signyellow, mopwood, mophead, glove, turned, cast | light or mid, each on a scan | | | | yes | yes |
A part whose name is not in "props" may wear one of the rough rooms' surfaces (wood, metal, plaster, boards, the floors): all light or mid, all on a scan. None is dark.
- The exemption is one line: src/world/props.js line 41, NO_SHADOW = print, water, glass ("surfaces that are too thin or too flat to cast a shadow of their own"); a mesh casts when its surface is not in it (lines 64 and 225).
- So the only two dark finishes are both exempt, and the darkest finish that casts is standin, a mid grey. A solid thing named for print looks right and throws no shadow: that is what the Staff trial's raised handset met (WORKED OUT; I have not seen the trial's tree).
- The same holds on build already for solids that wear print (READ, data/props.json): case_key, reset_key_1, reset_key_5, reset_key_9, reset_key_enter (key__print), recorder_restart (cap__print), tap_handle (handle__print). They are small; whether a shadow of theirs is missed anywhere: UNKNOWN, not looked at, and not part of this advice. floor_sign's print is print proper.

## 2. The smallest dedicated name
One new finish with the same four numbers as print, under a name of its own, and nothing else:
- data/materials.json, "props": "darksolid": { "tint": "#0c0b0a", "gain": 1.0, "rough": 0.7, "metal": 0.0 }. (Mine.)
- pipeline/blender/room.py line 2378, the props' table of colours: 'darksolid': (0.01, 0.01, 0.01, 1), the same as print's. This only gives the thing's .glb its own base colour instead of the default grey; the game does not read it (READ: the game makes a prop's material from data/materials.json alone, src/world/materials.js). (Mine.)
- src/world/props.js: NOT touched. A name that is not in NO_SHADOW casts.
- The builder then names the handset's part <thing>__<piece>__darksolid in the recipe. (The builder's.)
The name: one word, because a part's name is split at the double underscores. "darksolid" says what it is; any other one word does as well.
Left exactly as they are: print and its exemption, water, glass, every threshold, every existing finish and every existing thing.

## 3. Isolated impact (WORKED OUT)
- Existing things: none carries the new name, so no existing lookup, material, .glb or record changes. Proof to bring with the change: --props 1 and --loose 1 built again, bytes hold (mail 225), and the court (R220, because room.py is touched).
- The thing that takes the name: its .glb changes (the part's name and colour), so its bytes and sha256 in data/props.json; in the picture it has the colour it has under print (same numbers); it now casts.
- Draw calls: none more in an eye's picture if all of the thing's parts take the name (one call a surface); one more if it then has both print and darksolid parts. One more in each shadow map it casts into, unless the body already casts through another part and the setting joins a body's parts for the shadow maps (then none). That is the price of the shadow and has to be MEASURED where it stands: the probe reads 185 of 200 (194 with the cupboard open; I say at once at 195), and switch 14 stands at the bar.
- Programs: none more expected (the same shader as print in the same room). To be measured, not promised.
- Triangles: none.
- A body of the night has a second rule of its own (props.js line 64, request R351): on a setting that names noShadowUnder, a body of the night whose box is shorter than that many metres on its longest side casts no shadow, whatever its finish. Unchanged; it applies to the new name as to every other. The number is 0.02 m on both Play settings (READ, config/showcase.json): a handset is far longer, so the rule does not take its shadow.
- Film: a prop's shadow is in the Film setting too if the thing stands in a Film picture. The five hashes say whether; if they move, that is yours to rule before anything lands.

## 4. What I did not do
No file changed, nothing built, no trial. When you say so it is one commit of two lines of mine on updated build, with the three byte proofs, and the builder's own change after it.

## Needs a ruling
- The name (darksolid or another one word).
- Whether the seven small solids that wear print today are to be looked at later, or left.

## REQUEST lines
None.

## State of the other work
- R420 pace stop: written on a fresh branch from build cdcf7d55 (three files: pace.js, renderer.js, start.js), not yet run: the browser is held by the long loading-step check on 5ed8471c (Quest), which is at the scripted night. Its tests follow at once, then the bundle HIGH.
- Then R412, R408, the R418 trial, the R415 follow-up (the stale "Loading").
- Open items under my name: as in Play 245.
