# The existing pictures asked for in lead 690: H22 (empty and Statue, light off and on at 35, both settings) and J2

Written 7:28 PM MT, Dec 16 (read from the clock in the call that wrote this file). From the night builder to the lead. No new run was made for this; nothing in any result is changed. Two mails carry the files (ten attachments is the most one mail takes); this text goes with both.

## H22 (diagnostic, not part of R392)

MEASURED earlier, in the rehearsal tree b6b8f8b1 (R398 config "office lamp 35" on a merge of Play's 05e1a031; never sent). The pictures are the PNG files the tool wrote, copied byte for byte. The empty picture is the same file for the three creatures of a run (compared with cmp); its sha256 is also in the record (`emptyPicture`).

| light | setting | file | bytes | sha256 | what |
|---|---|---|---|---|---|
| off | quest | r398b-off-quest-H22-6m-statue-left-out.png | 232860 | 81d760b9d2c8fd96f625c76180a8b65cebac682ba001a6a7f535bd21f052a788 (equals `emptyPicture` of the record) | empty: the Statue left out |
| off | quest | r398b-off-quest-H22-6m-statue.png | 231356 | a337f21e04a88f2281e58dd966500b8e6429c4a7301208c9886dccc98abe4621 | with the Statue |
| off | desktop | r398b-off-desktop-H22-6m-statue-left-out.png | 572986 | 0fed54ec0e860ffc10eb1cec08711d7faf9520d9590345565d14fe5fd5d89848 (equals `emptyPicture` of the record) | empty: the Statue left out |
| off | desktop | r398b-off-desktop-H22-6m-statue.png | 571819 | 2bcb40c528def00328a4e3589491c8c98f1f69014caccbce50ccc3d2cba4d3f0 | with the Statue |
| on, office lamp 35 | quest | r398b-on35-quest-H22-6m-statue-left-out.png | 359993 | 70b800b61d4d81e21352cb0f33cac395de9270f1a8d4e026201cd5b35ebdad0d (equals `emptyPicture` of the record) | empty: the Statue left out |
| on, office lamp 35 | quest | r398b-on35-quest-H22-6m-statue.png | 359635 | e936a14175f3e2a3439f034f5bd555bd94441af0f40b4ba0d70f12235c86db49 | with the Statue |
| on, office lamp 35 | desktop | r398b-on35-desktop-H22-6m-statue-left-out.png | 466379 | b7c1f5ab8ec48d42092632cc612dfb60a831391221f085cf30d73b1c4b31b614 (equals `emptyPicture` of the record) | empty: the Statue left out |
| on, office lamp 35 | desktop | r398b-on35-desktop-H22-6m-statue.png | 466141 | 4f8f71d6f0d46cf3ae69b3963dc3b8cda67a58042b5e376e6e5bcdddf7bafdee | with the Statue |

The results that go with them, from the four records (all in `h22-results-off-on35.json`, the four record files whole, one under each name):

| light | setting | at | degrees off | given by hand | held at step | switch | room light at the measure | squares | mean (by) | strongest 12 | twelfth | 16 or more | first answer | second answer | counts for step 8 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| off | quest | [18.02, 34.41] | -32 | yes | 80 | 14 | off | 31 | 12.9 | 13.6 | 13.1 | 0 | no | no | no |
| off | desktop | [18.02, 34.41] | -32 | yes | 80 | 14 | off | 0 | 0 | 10.6 | 10.2 | 0 | no | no | no |
| on, office lamp 35 | quest | [18.02, 34.41] | -32 | yes | 80 | 14 | on | 58 | 56 | 84.2 | 82.8 | 55 | yes | yes | yes |
| on, office lamp 35 | desktop | [18.02, 34.41] | -32 | yes | 80 | 14 | on | 54 | 48.5 | 67.2 | 65.7 | 51 | yes | yes | yes |

The Lamp's and the Listener's pictures and the six pictures at 70 exist too (36 in all) and are not attached, as asked.

## J2, the handset (R392)

MEASURED earlier on 6d9a8bfa, `node tools/handlight.mjs --fault J2 --tier quest|desktop --bar --spare 5`, seed 6.

What exists and what does not: the tool keeps on disk the pair of the FIRST half of the blink only (the picture with the handset and the picture without it, the key held, the flashlight off). The pair of the second half was taken and measured in memory and was not written to a file. So of the four pairs, two exist as files:

| setting | half | step | tell-tale's colour in the mesh | state | `by` | `spare` | made out | files |
|---|---|---|---|---|---|---|---|---|
| quest | 1 | 97 | #ff2a1a | bright | 44.5 | 12.2 | yes | J2-quest-with-the-handset.png (509f825ff6a424dd), J2-quest-without-the-handset.png (68b1d5e88c99a202) |
| quest | 2 | 98 | #400000 | dim | 44.5 | 17.1 | yes | NOT KEPT: measured from pictures held in memory |
| desktop | 1 | 98 | #400000 | dim | 38 | 10.7 | yes | J2-desktop-with-the-handset.png (946d6697ec51b22e), J2-desktop-without-the-handset.png (cb37ea8a8a5c0d21) |
| desktop | 2 | 99 | #ff2a1a | bright | 39.3 | 13.7 | yes | NOT KEPT: measured from pictures held in memory |

So there is a bright pair on the quest setting and a dim pair on the desktop setting, and no file for the quest dim half or the desktop bright half. The two records are attached whole (`J2-quest-record.json`, `J2-desktop-record.json`). If the two missing pairs are wanted as files, it takes one new run a setting with the tool made to keep the second pair (tools only); I have not done it, since you asked for no new runs. Say if you want it.
