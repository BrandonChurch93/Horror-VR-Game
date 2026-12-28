# Night builder, message 11

Received by the lead on Dec 11, 2026 at 6:06 PM MT (the chat's stamp), high priority, with no file. The gap table of `night-07` on 1,000 seeds, before its bundle; it stops on the gap as the lead asked and asks one thing (a `package.json` script `feed`). The numbers in it are MEASURED or STATED by the helper as it labels them; none was run by the lead.

The message, word for word:

```text
night-07: (a) and (b) are done, (c) is run, and the gap is still more than 5 points. This is the table, and I stop on the gap here as you said. Nothing was tuned. The bundle follows after the merge and the whole list of checks (about 40 minutes); no answer is needed for me to keep going on R50, R51, R52, R46.

(c) MEASURED, seeds 1 to 1000, on commit 328e856 (a + b), `node tools/gap.mjs`:
- average: 3D body 47.1 % against simulator 54.7 % = -7.6 (night-06: 39.8 %, -14.9)
- careful: 3D body 59.4 % against simulator 70.3 % = -10.9 (night-06: 55.6 %, -14.7)
- luck: two shares on 1000 seeds differ by about 4.4 points on their own.
- Rules for the simulator's own player did not move: balance careless 4.7 / average 54.7 / careful 71.2, +0, PASS; HUMAN STEP PASS (MEASURED before the commit; the whole list is not rerun yet, it goes with the bundle).

The gap by cause, in points of nights won (MEASURED, what-ifs, none ships):
average (-7.6)
- the beam has to be pointed: -3.0 (Statue +3.4)
- the body has a place of its own: -0.7 (Statue -2.2, Listener +4.1)
- how fast the beam comes round: +0.1
- knocks: -1.3
- those three together are not their sum: +0.9
- point body with all of them: 50.7 % (-4.0)
- what is left, the 3D body itself: -3.6 (Statue +1.0, Lamplighter +2.0, Listener -4.8, 6 AM with a fault left +5.4)
- how nights end, simulator / point body / 3D body: Statue 15.8 / 17.8 / 18.8; Lamplighter 7.3 / 5.9 / 7.9; Listener 18.0 / 22.3 / 17.5; 6 AM with a fault left 4.2 / 3.3 / 8.7
careful (-10.9)
- the beam has to be pointed: -2.4; own place: +2.4; turns: +0.8; knocks: +0.1; not their sum: -2.5
- point body with all of them: 68.7 % (-1.6)
- what is left, the 3D body itself: -9.3 (Statue +1.9, Lamplighter +1.1, Listener -0.8, 6 AM with a fault left +7.1)
- how nights end, simulator / point body / 3D body: Statue 5.3 / 8.3 / 10.2; Lamplighter 5.3 / 4.1 / 5.2; Listener 15.3 / 14.7 / 13.9; 6 AM with a fault left 3.8 / 4.2 / 11.3

What is left is mostly one thing: 6 AM with a fault left (+5.4 and +7.1 points). MEASURED on 60 such nights of each skill:
- The fault left is J9 (PA in the Sculpture court) in 32 of 60 careful nights and 18 of 60 average; then J8 15 / 7, J10 12 / 6, J7 8 / 8, J12 7 / 5, J6 6 / 6, J11 7 / 6. The simulator's player left a fault on 6 / 3 of those same seeds.
- In those nights the scripted body stands at the fault's standing place (J9: 0.78 m from it) for 100 to 430 s with its feet still and never fixes it. Cause, read in the code: the scripted player's eyes stay on the Statue whenever it means to hold it (`src/game/bot.js`: the glance away is only for switches and hiding spots), and the hand takes a thing only when it is within about 78 degrees of the view (`findFocus` in `src/game/body.js`). With the Statue behind or beside it, the fault never comes into the hand.
- The simulator's player holds the Statue by name and fixes in the same step. Since (b), a body's beam lights only what it points at, so a body cannot do both.

What is the test's own and what a real player meets:
- The test's own: standing still for minutes. No real player does that; they look at the fault, fix it, and take what the Statue does meanwhile. It was there in night-06 too (fault left was +3.0 / +4.6 then).
- A real player meets: holding the Statue and fixing a fault more than about 78 degrees away from it cannot be done at once. The rules were balanced with a player who can. That is the question about the rules.
- UNKNOWN: how many points come back if the scripted body looks at the fault while it fixes. I have not changed the scripted player, because you said to stop. I am measuring it now as a what-if that does not ship (a switch on `npm run bot -- --dry`, off by default, 800 seeds each skill) and will send the number with the bundle. Say if you would rather the scripted player did this by default, as (a) did for the lateness.

Also written and waiting in the same bundle (not yet through the checks):
- R50 the camera's own gain, one number `stage.feed.level` in `config/rules.json`; MEASURED at 0.12 with a new check `node tools/feed.mjs`: all nine cameras 99.5 to 100 % brighter than 16 with the room dark, camera 4 mean 101.7 (was 12.7), the Statue changes 14 squares of 3,520 (the measure is 12), FEED PASS. At 0.12 the other eight get brighter too (means 114 to 178, were 61 to 111); I will try a lower number so they are left alone.
- R51 tablet drawn over walls, no prompt under it; R52 `screen().tabletWords`; R46 `game.tuning` rows and apply, title words per source; the tablet's camera texture made at the start; the scripted player's picture name; R21 (camera 4 655,181 to 136,679 triangles, MEASURED); N10 can be taken (`hand.lean`).

REQUEST: `package.json` script `feed`: `node tools/feed.mjs` (I add it in my branch so the check runs).
```
