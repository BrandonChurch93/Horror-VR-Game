# Can you see the Listener through the gap under the van?

Dec 20, lead 1005, 2:47:34 PM MT. Rough Phase 5. MEASURED: Looking level 90° right, both eyes had a line to the Listener through the proposed gap at three of four sampled search times, versus none with the current wall. The recorded downward view and a level look ahead both missed it at all four. Nothing turns the player's head. The proposed opening is isolated, not in the [playable build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/30e34b47af0a4e04c843f08e938734beffccd640).

## The moving Listener

MEASURED: the [sprint](lead-1002-diversion.md#the-race-to-the-van) ends under the van. The guard keeps looking down 48° from the grip. The Listener starts searching at 59.5 s and gives up at 69.5 s. At seven scheduled views from inside, I checked the original angle, a level look straight ahead and a level look 90° right. Only the first follows the recorded head input. The other two are sightline calculations, not changes to the run.

| Body step | Rules (s) | Mode | Original angle, both versions | Level ahead, both | Right, current | Right, trial |
| --- | --- | --- | --- | --- | --- | --- |
| 3552 | 59 | hunt | 48 / 236 | 1,303 / 1,432 | 1,110 / 913 | 1,110 / 913 |
| 3582 | 59.5 | search | 0 / 0 | 0 / 0 | 0 / 0 | 3,125 / 3,126 |
| 3627 | 60.25 | search | 0 / 0 | 0 / 0 | 0 / 0 | 2,040 / 1,710 |
| 3882 | 64.5 | search | 0 / 0 | 0 / 0 | 0 / 0 | 1,924 / 1,931 |
| 4167 | 69.25 | search | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 4182 | 69.5 | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 4335 | 72 | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 703 / 703 |

Each cell gives left / right counts of pixel centres whose rays reach the moving stand-in through the central part of an opening. Black wall and soft edge do not count. At 59 s the original downward view catches legs only (48 / 236 rays), before the search. With the right look and the proposed opening, the search starts with legs and torso and just 23 / 24 head rays. At 60.25 s only the torso and legs cross the centre. At 64.5 s the head accounts for 111 / 111 rays, the jaw 73 / 76 and the ears none. At 69.25 and 69.5 s the opaque part of even the proposed wall still blocks every remaining ray (33 / 75 and 60 / 104). The ears reach the opening at 72 s (50 / 52), when the Listener is already back on patrol. These isolated samples do not establish how long the view lasts.

The reader follows the same stick and hand packets through step 4335. It advances the actual stand-in once per body step, including the last step. Its four input, route and event identifiers must agree with the original visit. It samples the interpolated pose as for a held picture, projects all nine meshes separately for each eye, takes the nearest front-facing triangle and excludes points behind a nearer surface in the static Loading dock. It then compares the old interior and the proposed one on that ray. The interior is drawn over the room without a depth test.

UNKNOWN: actual contrast, recognition, hand or other moving obstructions, fade and comfort. These are not rendered pixels. First run the [two original visits](../../FLOWS.md#record-the-run-to-the-van) without editing either. Then compare matched eyes on a deliberate look right, with and without the stand-in, before considering a change. Preserve real head movement and the result when the guard never looks up.

## The gap between the wheels

MEASURED: in [the proposed interior](../../FLOWS.md#check-the-fixed-side-opening-under-the-van), only the van changed across 23 spots and 51 placements. The old interior covered all 11,289 left and 11,342 right pixel centres aimed through the selected side rectangle. In the proposal all 22,631 paths cross the 0.25-opacity black surface instead. This counts the opening, not the area of the creature. A separate uniform grid on the plane contains 5,671 points per eye. Do not add it to the eye counts.

I checked the [earlier geometry](lead-1004-van.md#a-fixed-side-opening-to-test) against the indexed triangles. The old two right-wall faces become 50. Ten have zero width where two columns meet the front corner. Both columns there are fully opaque. I verified the two triangle halves of each indexed cell, including the collapsed cells, and the area and opacity of the remaining surface. The other 58 faces agree. The old and proposed exit prompt agree in 9,747 placements, with at least 10 mm between the projected top and the soft edge in the measured right-wall placements. The low lean still loses the strip at floor level. Do not raise the guard or change the reach to compensate.

The submitted fixture passed 57 of 57 checks on both revisions. Intentionally omitting the lower limit that protects the text on the first revision gave 47 of 57, the same ten failures as in the owner's negative control. The second revision changes only comments. The independent reader checked 3,520 projected coordinates and rejected 52 faulty cases with the proposal present. The moving reader's separate constructed cases covered 120 crops, 11,930 projection points and 1,024 known leg pixels. A nearer wall blocked all of them, a half wall blocked 512, and 19 invalid inputs were refused.

## What the pictures show

- [915 · Cameras at the three doors](../../deliver/Horror%20VR%20Game%20-%20915%20-%20Tablet%20held%20on%20both%20sides%20of%20three%20doorways%20and%20the%20old%20bell%20prompt%20on%20Camera%203%20in%20emulated%20VR%20-%201280x2100.jpg). Two held left-eye views per row, 10 cm either side of a threshold. Camera 3 at the dock to corridor door shows the old bell instruction. Camera 4 is on the dock to Storage row and Camera 5 on the corridor to Great Hall row. The [earlier walk](lead-921-jar-escape.md#the-owners-throw-and-doorway) did not carry the bell instruction in any of its eight doorway samples. The held frame is not evidence of a walking bug.
- [916 · Right stick turn](../../deliver/Horror%20VR%20Game%20-%20916%20-%20Optional%20dark%20border%20during%20a%20right%20stick%20turn%20in%20both%20emulated%20eyes%20before%20and%20now%20-%201280x1400.jpg). Earlier visit above, current visit below. Both use the optional dark border. Fully black pixels fell from 58,483 left and 58,474 right to zero in this frame. The centre disk of radius 0.35 kept all 9,856 pixels per eye unchanged. This turn faces a wall. It is not a new creature visibility test.
- [917 · Statue catch, title and a separate dawn](../../deliver/Horror%20VR%20Game%20-%20917%20-%20Statue%20stand-in%20catch%20and%20title%20followed%20by%20a%20separate%20short%20dawn%20test%20in%20emulated%20VR%20-%201280x2100.jpg). The Statue stand-in during an extended catch, then the title after the cut to black. The bottom row is a separate 12-second dawn test. The doors stay chained with zero of three faults fixed. It is not a win after a catch. No row measures the timing of an ordinary catch.

STATED, visual inspection: in 915 the bell words cover the middle of Camera 3. The small print along the bottom of the tablet is hard to read, especially at phone width. In 916 the hand and the left edge of the room emerge from the old black border, but rings remain in the beam. In 917 a bright, featureless head fills both eyes. This tests a transition, not the look of a finished creature.

MEASURED: the six doorway images have the expected camera selection in each eye. At all 12 held positions the visibility table includes both adjoining rooms. Drawing all rooms instead of the selected set changed 0 / 0 pixels by more than 8 channel levels across the left / right eyes. Repeating the selected draw changed 0 / 0. The largest excess in one eye at one position was 0 pixels, within the allowance of 51. The settings, buzz sequence and the three end frames match the report. The reader rejected 64 bad inputs with the earlier failed visit and closed images included.

The three sheets double the original 320 × 320 eye pixels. No exposure correction, crop or retouching. Each row was checked independently against the original PNGs before JPEG compression. All rows and phone views were inspected. The signed sharing copies decoded to the same RGB values as the saved JPEGs. [Reproduction commands](../../FLOWS.md#check-both-eyes-at-the-doors-and-on-the-turn).

## The three landings

MEASURED: the isolated [replacement test](lead-1002-diversion.md#which-test-to-run) finished part 1 with 73 passes, no failed or unjudged rows and 29 stereo PNGs. The launch and body steps below belong to this visit, not the preflight fixtures. The first contact is calculated from the released base and gravity. The next two columns are actual sampled floor observations, not estimates of when the object first touched down.

| Release | Last held step | Computed contact | First floor sample | Still there | Travel (m) |
| --- | --- | --- | --- | --- | --- |
| N3 · Jar (crate of empty bottles) | 9940 | 9981 | 9983 | 10003 | 3.5533 |
| N7 · Paint tins | 10112 | 10138 | 10155 | 10175 | 0 |
| N12 · Spray bottles at the cleaning cart | 10287 | 10316 | 10319 | 10339 | 0 |

The thrown jar stands in for a crate of empty bottles. Predicting from the controller missed the landing by 34.67 cm. Predicting from the bottom of the jar missed by less than 0.001 mm in the simulation. I also reconciled the [spray booth controls](lead-1003-booth.md#look-from-cover), [van and dock actions](lead-1004-van.md#screens-from-the-current-test) and door and ending controls with the complete report.

The independent beam check uses a slower Statue for this visit only. From 11 m, the Statue held as the guard turned their head 60°, 90° and 120° with the beam still on it. It came 1.098 m closer while the hand pointed away and held for 120 more steps after the beam returned. Do not use that speed as a chase measurement. This was a staged interaction, not a run from the office.

The previous [full visit](lead-923-turn-visibility.md#qa-18--all-three-visits-finished-overall-fail) remains a failure. Normal-speed encounters, the speed board and a joint check of all three new reports still belong to [R492](../REQUESTS.md#L1008). No QA 18 verdict on the replacement from just the first part. Neither trial is merged.

## Reproduction record

MEASURED: [previous records](https://github.com/BrandonChurch93/Horror-VR-Game/commit/35d6f690ddf965739ee184032b2dba5e654510f7). The first test and both van proposals retain separate local refs. Only the tools, these records and the three pictures are new on build.

| Item | Identifier |
| --- | --- |
| Game on build | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Records 327 | `35d6f690ddf965739ee184032b2dba5e654510f7` |
| VR replacement, not merged | `f6b19445df1dc914428dfc7283d0762784cb2bf7` |
| VR replacement tree | `c0367954fe6f2ae89a9936d928c63b6e8a5799d4` |
| VR replacement test | `d62fa2c8ef2f05690b1ba2a727c85fdf9c3023d0246ad9ae139f12833a85a65a` |
| Owner manifest | `0bfd1e0eaaf2d418ca4ce41afbef225e708869b30c5cea481cffb6b44e64df29` |
| First part, report | `d85147afd57dbc544ba66d94ca5fe51eb095179436c98674c015d3958e0d0247` |
| First part, launch through exit | `0bda9bf5c22403f9a881fd393fda21354f31b62130885773b1456b2a304b85e4` |
| Van proposal (unmerged) | `683a93cbe33613f29a41ccac5d88951a06a9d21b` |
| Comments (unmerged) | `ed6da38aa9c5b9eb2f81d8f14c4065003a038a15` |
| Static dock | `d4627b971562c6d54c2234c2abe939b7329fbfd87179a691abe9a50a656d8123` |
| Sprinted trajectory | `db8c6d1a626fdf59e9349e2eee54dfcc65a7d3fba8fb1ffc3b1c55c21b8325f2` |
| Sprint commands | `0eb1d0c551ef8a0e39ce48f830539fd87b5a3dd120dc8484d53a86d86ed3b80e` |
| Moving geometry | `fed4765273bc94dff463124ecfc1309c11801103713740de01d8e40fcb7f4544` |
| 57 of 57 | `c9b8799c230a022bd2a419cfe6e2df9a3ef1c61df2726740dcd1ec0925d40f5e` |
| Lower stop removed | `f6889c484912f48959b49dfc4b0327f42a2742234e5370ca9e8530e3642c0b3b` |
| door-D1-before | `c18ad8c0df23f709a30e37676a401f2bca3c7336593eac8b8c84558cad95b0f2` |
| door-D1-past | `fb7d9da07433780a7e81bb367b0f567ffa64eb11fed65fde5e4831a7301e97c4` |
| door-D6-before | `e6dd793df4900519851d9dc74cacf0bc7a4905bde983102da89906c460887a9f` |
| door-D6-past | `d93e5d8c2398cdbe17bf2b4f62320235f4ca194163d900200f493748ed3e1c3f` |
| door-D11-before | `1b96d5a3ad1ffed54c139a46dd29478aafba58ec0e9f8e83b1ea6f785503186a` |
| door-D11-past | `c75931f44ba02349bb4ace6a595daec84a22a2a8e5a3889f8f8f3a92412e630e` |
| tuning | `767a5d3df2425191fa37b43dd4482da09e745f1fe90be070d82867f2a4138cf0` |
| snap-row | `b98cb7864fcf8ace17cb30c68a9bcbcd795eb7eb06d890811ec2488f7e12371e` |
| edge-on | `e1da3295f395725902d3c7c2a3587d9edc209551547e6f10e9d7c442cb06aff2` |
| comfort-rows | `308c2e91937e3270d87daa66516c5f10605ee4a93d34d7c33ac3a4134b62b09c` |
| catch | `53aa8267996c83bcc3f1767a78142076177953e6c7846aa3a3d1418d70c235c3` |
| ended | `1370985fdea42a8c41dcf8749c86ab2821a012d749e8952438233c23a29802e0` |
| dawn | `11a0ece279af941cb6f0947c111b5ff913a03b91348fe76233732555018e8c66` |
| Earlier edge control | `3f6df4d15eb25ad1cf327fcaead9dac632230b2c97cd46448a872f0c224cbf50` |
| Picture record | `56ae91b3128b863cbdc813919003e923cb6b3f954218b139a597217aa343246a` |
| Post-share check | `152f26b4f93391dc7e0ae18838f2c08f3176a5e6f12876b99c62021673cee33e` |
| 387landing | `7ed3fd647fad79ae6271da570de968d0c69fe5c1018081ebe76a79c43d126793` |
| 387opening | `7a8a7d2a053bc789800946256ff0c07485a404e2b99196a598fcf21ca74f20c1` |
| 387cover | `4a1df185ffe77e3be6e20e8bc34f191775ecd08fbdf692e926d7dd058e4c0962` |
| 387dock | `87f4583aef5fd169cee01634647121b2577996f31fa7a831504e913ce4091dad` |
| 387doorEnd | `f464a0e7d137634aba1d888322a29a775225672eda08542c6cd80d6e109b8f3a` |
| 387topology | `76b4dc873215eb3113cb5868aa53bc7a29a6ca2e9d72f1474ac237e7a705d982` |
| 387paneBad | `4d0d68e0e91e21d5c7a7d2dd19c446ab96514e5c1e343f67a0f3f46b6e1eedef` |
| 387motionCases | `58264e5bf2472059b3ab5c6f353b98d7ce6a65330209eb58437d43f6a788f1ce` |
| 387turnControls | `8b2fb2e8133151125dd17f8d164689f71fa6e8cc038712aab5e67480239a4350` |
