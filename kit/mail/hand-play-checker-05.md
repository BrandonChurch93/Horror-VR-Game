# Hand-play checker, message 5

Received by the lead on Dec 11, 2026 at 5:02 PM MT, low priority, with no file. A progress note; it asks for no answer. The numbers in it are STATED by the helper as MEASURED in its sandbox on its merge ba5415b (the same tree as `origin/build` at 5742153, `night-05`); the lead has not run them.

The message, word for word:

```text
Hand-play checker, progress note, Dec 11, 5:02 PM MT (clock read 17:02:06). `check-02` is not sent yet; it follows when the stand-in lines for the Lamplighter and the Listener have run on both settings. Your 4:46 PM mail is read: `check-02` will say the commit of each line, then the two `play-04` looks on 68cb8d1.

All of this ran on my merge ba5415b (= `origin/build` 5742153, `night-05`), seed 1 unless said. MEASURED:
- Flow, `desktop`: 14 pass, 0 fail (run before the two new sound lines were written). Flow, `quest`: 16 pass, 0 fail, with the two new lines: `cloth` came with `crouch` and with `stand`; in hiding spot H2 all 8 steps inside had `heartbeat` (hiding true, near 0, hunted false) and `breath` (held); `cloth` came on the way in and on the way out; out again, with nothing awake, neither was in the list. `hour` is not tested yet (it needs 120 s of a night; it goes with the dawn lines).
- Cameras, `desktop`: 10 pass, 1 fail, same as on bc02250: `FAIL  cameras/C4  digit 4 shows camera 4, Sculpture court: not black, not another camera's picture, shows its room` (mean 12.7 of 255; 23.7% of the picture brighter than 16; "not black" is my measure). The 18 camera pictures at bc02250 against 5742153: one square of 3,432 differs, in camera 4 dark, at the Statue's head.
- `FAIL  cameras/C4-statue  extra, asked by the lead: in camera 4's picture, room dark, the Statue on its plinth can be told from the room`: seed 5, 2 squares of 3,354 differ between the Statue there and gone, by 18.4 of 255 on average (at bc02250: 3 squares, 25.3). It got dimmer with `night-05`. My measure wants twelve squares.
- `FAIL  cameras/tablet-whole  extra, from a finding: the tablet is whole (no wall in front of a part of it) when held up at each light switch and each fault`: same five switches (9, 10, 11, 12, 16), 10.9% to 11.4% of the tablet differs; the other 23 places whole.
- The Statue with the flashlight off, from 6 m in the court, player's own view, `desktop`, seed 0, no test setting: room dark PASS (108 squares of 32,400 differ between there and gone, by 22.8 on average: it reads as a dark upright shape against the moonlit floor); room lit PASS (133 squares, by 91.9).
- The Lamplighter and the Listener: no answer yet. They do not stay for a picture on this machine (the Lamplighter was on the player 2 s after its wake, the Listener was in the corridor 5 s after), so I am rerunning those two with their speeds set to a centimetre a second through the test-only `window.__game.set`, which the line says. `quest` cameras and stand-ins are not run yet.

A fault of mine, found and fixed: my helpers read the step's list of sounds by name, and it is a list of `{ what, ... }`. That is why earlier camera lines carried `soundInTheStep: null`; it was never a pass condition. No reply needed.
```

What the lead did with it: no answer was needed and none was sent. Noted in `kit/PROGRESS.md` ("Running agents", "Open items") with the twenty-sixth status: camera 4 still fails on `night-05` (mean 12.7 of 255) and the Statue in it got dimmer with `night-05` (2 squares of 3,354 against 3 at bc02250), which is the other side of turning the stand-ins' own light down; from the player's own view at 6 m in the court the Statue reads with the flashlight off, room dark and room lit (PASS both). The wall in front of the lifted tablet stands as before (switches 9, 10, 11, 12 and 16, about 11 %). Next from it: `check-02` with the commit of each line, then the two `play-04` looks on 68cb8d1.
