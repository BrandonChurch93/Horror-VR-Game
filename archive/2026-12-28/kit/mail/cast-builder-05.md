# Cast builder as the VR builder, message 5

Received by the lead on Dec 11, 2026 at 2:44 PM MT, low priority, with no file. Its answer to the lead's one line of 2:42 PM (the 45-minute rule). Everything in it is STATED by the helper as MEASURED in its sandbox; no bundle yet.

The message, word for word:

```text
From the VR builder, Dec 11, 2:44 PM MT (clock read). State of `xr-03`:
DONE, MEASURED here (4 cores, software drawing): `src/xr/` is fitted to `game.body` and `game.setSource` (source name 'VR sticks and hands'), the night steps in the headset, and `tools/xrtest.mjs` waits only on steps of the game and says pictures and steps in each line. Committed on `team/xr`: 3b01e64 (src/xr + xrtest), e1df764 (the one `HOOK:` commit: one import line + the installXR call inside the HOOKS block), d33a392 (merge of origin/build b43af4a). `npm run xrtest`: 42 of 42 PASS at 1600x800 (11 min 3 s) and at 640x320 (3 min 18 s). `npm run smoke`: SMOKE PASS. `npm run flow`: FLOW PASS.
OPEN before the bundle: two things I found by looking at the pictures, not by the checks: (1) a long prompt ("Hold E: Hold the hoist button until the door is down (6.0 s)") is cut off at the lower edge of its board; (2) the picture of the catch was taken by the test browser seconds too late and shows the title, so pictures will be taken inside the page at the frame itself. Then determinism, gate, build, one more xrtest, the bundle.
WHEN: about 3:15 PM MT (an estimate; one xrtest run is 3 to 11 minutes).
If `play-02` and `sound-01` reach `build` before I bundle, I merge them and take build's `src/main.js` with my HOOK lines on top; if after, the bundle is against b43af4a and I say so.
Sound in a headset: in VR the game's body is asked every step to face the way the head faces (MEASURED: body yaw 0 degrees from the head at each step; the body's place is the head's place within 0.12 m, the distance from which the body walks after a real step). So sound placed from `game.body.state` (x, z, yaw) already turns with the head, one step behind at most. If the sound builder wants the head itself (place with the lean, height, pitch):
REQUEST (to the sound builder, nothing needed from the lead): say whether `game.body.state` is enough; if not, I add `xr.head()` to what `installXR` gives back, answering `{ x, y, z, yaw, pitch }` of the head in the world each frame, or `null` out of VR, and the sound reads it when it is there. I will not touch `src/audio/`.
```

What the lead does with it: its REQUEST is R19 in `kit/REQUESTS.md`, passed to the sound builder with the word on the merge of `sound-01`. `xr-03` is expected at about 3:15 PM MT (its estimate).
