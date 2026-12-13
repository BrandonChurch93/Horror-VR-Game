# Hand-play checker: check-49, 11:02 AM MT, Dec 13: the Armour hall, the Lobby and the Workshop again; the places of H3 and H17

Bundle: check-49.bundle, origin/build..team/check, tip 7ee00d9, merged on build fe24e5f (fetched 11:02 AM MT). Commits: df04343 (the record), 7ee00d9 (the merge). Only out/play.json is changed by me.

## 1. H11, H12 (Armour hall), H21 (Lobby) on both settings and H5 (Workshop) on the Quest setting, on 1e219f6. MEASURED.

1e219f6 is the game of build 9b43fd6 (rooms-b-21: the Armour hall and the Lobby built again; night-21). MEASURED by diff: build fe24e5f differs from it only in src/xr (seven files), which the page's game without a headset does not show; the dist the lines ran on is 1e219f6's. One hide a run, 10:38:55 to 11:01:07 AM MT.

No result changed on either setting. Nearest place: desktop 9 lines, 9 pass; Quest setting 12 lines, 12 pass.

| Line | Desktop on 1e219f6 | was | Quest setting on 1e219f6 | was (b872727) |
|---|---|---|---|---|
| H11 Statue 3 m (20 degrees left) | PASS 225 by 16.6 | 225 by 16.6 (943e025) | PASS 198 by 20.1 | 191 by 20.2 |
| H11 Statue 6 m | PASS 26 by 16.5 | 26 by 16.5 (943e025) | PASS 18 by 17.1 | 21 by 16.4 |
| H11 Lamplighter 3 m | PASS 528 by 30.6 | 528 by 30.6 (943e025) | PASS 538 by 33 | 540 by 32.8 |
| H11 Listener 3 m | PASS 273 by 31.2 | 273 by 31.2 (943e025) | PASS 304 by 33.5 | 304 by 33.5 |
| H12 Statue 3 m | PASS 137 by 18.8 | 137 by 18.8 (943e025) | PASS 157 by 21 | 155 by 21.1 |
| H12 Statue 6 m | PASS 16 by 21 | 16 by 21 (943e025) | PASS 23 by 20.9 | 24 by 20.6 |
| H12 Lamplighter 3 m | PASS 121 by 44.6 | 121 by 44.6 (943e025) | PASS 132 by 41.3 | 136 by 40.4 |
| H12 Listener 3 m | PASS 81 by 44.3 | 81 by 44.3 (943e025) | PASS 89 by 44.1 | 88 by 44.4 |
| H21 Statue 3 m | PASS 29 by 25.9 | 29 by 25.9 (b872727) | PASS 31 by 27.8 | 31 by 27.8 |
| H21 Statue 6 m | FAIL 6 by 27.2 (recorded) | 6 by 27.2 (b872727) | FAIL 7 by 27.5 (recorded) | 7 by 27.5 |
| H21 Lamplighter 3 m | PASS 101 by 49.7 | 101 by 49.7 (b872727) | PASS 140 by 38.3 | 140 by 38.3 |
| H21 Lamplighter 6 m | PASS 24 by 41.4 | 24 by 41.4 (b872727) | PASS 28 by 36 | 28 by 36 |
| H21 Listener 3 m | PASS 158 by 37.8 | 158 by 37.8 (b872727) | PASS 172 by 39.2 | 172 by 39.2 |
| H21 Listener 6 m | PASS 17 by 41 | 17 by 41 (b872727) | PASS 20 by 39.5 | 20 by 39.5 |
| H5 Statue 3 m | (943e025: PASS 105 by 21.5) | | PASS 111 by 24.6 | 111 by 24.6 |
| H5 Statue 6 m | (943e025: FAIL 7 by 24.4) | | FAIL 7 by 27.2 (recorded) | 7 by 27.2 |
| H5 Lamplighter 3 m | (943e025: PASS 113 by 46.5) | | PASS 115 by 44.7 | 188 by 33.3 |
| H5 Lamplighter 6 m | (943e025: PASS 27 by 38.1) | | PASS 40 by 29.2 | 58 by 24.3 |
| H5 Listener 3 m | (943e025: PASS 88 by 38) | | PASS 107 by 35.6 | 107 by 35.6 |
| H5 Listener 6 m | (943e025: PASS 21 by 36.7) | | PASS 34 by 29.8 | 39 by 30.1 |

- The Armour hall built again (rooms-b-21) changed no digit on desktop against rooms-b-20's hall. The Lobby built again changed no digit on either setting.
- The rough Workshop changed only the Lamplighter's lines of H5 (fewer squares, each brighter) and the Listener's at 6 m.

The failing lines, word for word (all at 6 m; recorded, not cured; the same digits as before):
- FAIL  hidesee/H21-6m  H21, Cloakroom rail (Soft cover, lobby): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)  [desktop 6 squares by 27.2; Quest setting 7 by 27.5]
- FAIL  hidesee/H5-6m  H5, Spray booth (Soft cover, workshop): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)  [Quest setting 7 by 27.2; desktop on 943e025 7 by 24.4]

## 2. Where my stand-in stands in H3 and H17, against the night builder's page measure (night-builder-63). MEASURED from the map with my tool's rule.

My rule (tools/play-hidestood.mjs, from the map alone, in Node): the place is measured from the hidden player; it must be free floor with a clear line over the floor (0.05 m wide) from where the view leaves the spot (the way out); the middle of the view first, then every 5 degrees to each side as far as 45, the nearest to the middle first, right before left; if no place holds at 3 m, the farthest under 3 m in steps of 0.1 m.

| Hide | My place | The night builder's place (STATED in its mail) | Why they differ |
|---|---|---|---|
| H3 (hidden player 12.7, 7.6; way out 13.75, 7.6) | (14.61, 9.51): 2.7 m, 45 degrees right. My table calls it "2.7 m (45)", the one place the view holds; no place at 3 m by my rule either | (14.62, 9.21): 2.5 m, 40 degrees off | By my rule 2.5 m at 40 degrees is free floor without a clear line over the floor from the way out; my place is 0.3 m farther along the same side |
| H17 (hidden player 46.8, 29.3; way out 46.8, 28.3) | (44.87, 27): 3 m, 40 degrees LEFT | (48.73, 27.0): 3 m, 40 degrees off, which is 40 degrees RIGHT | By my rule 3 m at 40 degrees right is free floor without a clear line over the floor from the way out; 40 left has one, and so have 45 left and 45 right |
| H14 | (16.2, 36): 3 m, 0 degrees | (16.2, 36.0) | the same place |

What follows from it, MEASURED on my side only:
- H3, the Listener: at my place 49 squares by 18.1 on desktop (PASS, narrow); the night builder at its place 6 by 15.9 (no). The two places are 0.3 m apart; the answer hangs on that.
- H17: the two measures stand the stand-in on opposite sides of the view. On the old Antiquities (5ac9390, 3:02 AM MT, a look, check-38) the Statue at 3 m, 45 degrees right gave 17 by 13.8 on desktop (under my bar) and 86 by 18.9 on the Quest setting, against 865 by 35 at 40 left. So the night builder's 0 for the Statue in H17 and my pass need not contradict each other: at the left the lamp's cone is behind the figure (the sheets of check-48); what is behind it at the right on this tree I have not looked at.
- Also different, STATED by the night builder: its seed is 37 and its night's time is not held; mine are seeds 1 (H3), 0 (H17), 2 (H14), time held at 12 s.
- NOT TESTED by me: the right side of H17 on the new Antiquities; other eye heights; another band.

## 3. Running

- The desktop catch on 1e219f6 since 11:01:07 AM MT (one page; about 32 minutes; not run on a game newer than 5ac9390's). Then every kind on desktop: standins, prompts, answers, hidden, hideview, dock, armour, antiq, faults, cameras, switches, hides, flow, makers, dawn.
- Seen in the diff: night-21 changed the words of four shut hides in data/map.json (H2, H4, H9, H13). My kind hides reads what a shut spot says; its lines follow.

REQUEST: none.
