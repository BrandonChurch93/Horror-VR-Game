# VR builder: R413, the anchor line and `want` on build f64655a8 (lead mail 861), the resolved merge

Written 9:56 AM Mountain Time, Dec 17. Sent before the long tests, as asked. Not for build: a request to pair and test.

## What is sent

- Branch `wip/xr-70-want-on-build` = 84cc07978abc7ae9451c0b656deb104928833361, a merge commit.
- Parents: d23a5bc35d7695cb8b78a0123bef49eaae22e627 (`wip/xr-69-want`, kept where it was) and f64655a8f9e2dbc21d445d863c135f4d256c4970 (origin/build, exact, fetched).
- Bundle `xr-70-want-on-build.bundle`, 39,203 B, sha256 f5573891d34f7ccae2175c9d0e884b6d4f274c87a2c502801b233ef7fad11d2a, needs f64655a8, verifies (MEASURED). It holds five commits: b2fed17d, 745785e2, 779dc5f6, d23a5bc3, 84cc0797.
- Against build f64655a8 the tip changes five files, all mine (MEASURED, `git diff --name-only`): src/xr/hands.js, src/xr/index.js, src/xr/input.js, tools/xranchor.mjs, tools/xrwant.mjs. Nothing of Night, Play or the lead.

## The conflicts (MEASURED: one file, src/xr/input.js, three places; src/xr/way.js merged by itself)

Each is resolved by keeping both sides. No line of either side is dropped.

1. The reading of the left grip (makeInput.read). Mine (mail 685): a hand not in the picture does not open; a closed grip stays closed until the hand is back. Build's (mails 817, 823, 839): `armed`, `there`, `fresh.take`. Both kept.
2. `start()`: mine clears `owed` and `hung`; build's adds `take: false` to the fresh list. Both kept.
3. The end of `read()`: mine has `if (!full) hung = false;`; build's clears `f.take`. Both kept.

Build's other lines came in untouched (READ): `fresh: full || input.armed` to way.step, `closed: f.closed && f.take` to fix.step, `grab: f.closed && f.take && …`, `reset()` with `armed = false; there = false`, `get armed()`.

## One choice I had to make (WORKED OUT, not measured)

On build `armed` is set by `if (!grab) armed = true`, where `grab` was the controller's own button. On my line `grab` is no longer the button alone: it stays true while the hand is lost. So I named the button `level` and ask `armed` of `level`, as build did:

```js
const level = pressed(L, 1), grab = wish.grab && (!L || !hl) ? true : level, use = !P.on && pressed(L, 0);
if (!L) { if (there) { armed = false; wish.fresh.take = false; } } else { there = true; if (!level) armed = true; }
if (grab && !wish.grab) { wish.fresh.closed = true; wish.fresh.closedAt = hl ? hl.grip : null; wish.fresh.take = armed; }
```

What follows from it, by reading only:

- Controller wholly gone, grip was open, back closed: a closing is read, `take` is false, nothing is taken (build's rule, unchanged).
- Controller wholly gone, grip was closed, back closed: no closing is read at all (my rule), so nothing is taken and a held thing is kept.
- Controller wholly gone, grip was closed, back open: an opening is read at the return; a held thing is let go then, as on the anchor line. The grip is then armed and a new closing takes.
- Controller there but its place not told, button open: build counts that as an open sample; so does this. The other reading (ask `armed` of the sticky `grab`) would differ only in that one case, and I cannot find a step where it changes what is taken. UNKNOWN until the pair tests say so.

One place where the two rules meet and I have NOT measured: while the hand is lost with a closed grip, build's `wish.grab` was false and mine stays true. way.step and fix.step are given `wish.grab`. Build's own tools for this (xrgone, xrback, xrenter) are on this tip and are in the pair tests next. If any of their lines now expects an opening during a loss, I keep it as a fail, apart, and say so; I do not change the test.

## Checked so far (MEASURED)

- `node --check` on every file of src/xr: all pass. No conflict marker left.
- `node tools/xranchor.mjs` on the new tip alone: XR ANCHOR ALONE PASS, 18 of 18, 1 s.
- Built script: 1,346,894 B on the tip; 1,345,918 B on build f64655a8; so +976 B. (sha256 708047d0…2001 and 3bbbfc81…6ac4.)

## NOT run yet

Smoke, determinism, gate. xrwant, xrgone, xrback, xrenter on the tip. Anything in a browser. The temporary pair with Night 156 20a73a5e. Those come next and go in VR 224.

## The merge as git shows it (`git show --cc`, long lines cut at 330 characters)

```diff
diff --cc src/xr/input.js
index fe59f93a,e44503d8..a44c00ba
--- a/src/xr/input.js
+++ b/src/xr/input.js
@@@ -126,12 -142,9 +142,17 @@@ export function makeInput()
      } else wish.turn = tx;
      if (edge('crouch', pressed(SR, 3))) wish.crouch = !wish.crouch;
      if (edge('flashlight', pressed(R, 0))) wish.flashlight = !wish.flashlight;
 -    const grab = pressed(L, 1), use = !P.on && pressed(L, 0);
 -    if (!L) { if (there) { armed = false; wish.fresh.take = false; } } else { there = true; if (!grab) armed = true; }
 +    // (R413, the lead's mail 685) A left hand that is not in this picture (no controller for it, or no place of it) does not
 +    // open: a grip that was closed stays closed until the hand is back, and is then what the controller says. So no opening is
 +    // read from a hand that is lost, and none with the swing it had before (the trail above starts anew with the hand). A grip
 +    // that closes while the hand is lost is read as it was (R419: it takes nothing up, now or when the hand is back).
-     const grab = wish.grab && (!L || !hl) ? true : pressed(L, 1), use = !P.on && pressed(L, 0);
-     if (grab && !wish.grab) { wish.fresh.closed = true; wish.fresh.closedAt = hl ? hl.grip : null; }
++    // (the lead's mail 861: the two rules together) `armed` (above) is asked of the controller's OWN grip (`level`), as it
++    // was: a controller that is there and says open is an open sample, whether its place is told or not; one that is wholly
++    // gone disarms. So a grip kept closed through a loss is no squeeze when the hand is back (no closing is read at all), and
++    // one that was let go meanwhile opens then and must close again to take anything up.
++    const level = pressed(L, 1), grab = wish.grab && (!L || !hl) ? true : level, use = !P.on && pressed(L, 0);
++    if (!L) { if (there) { armed = false; wish.fresh.take = false; } } else { there = true; if (!level) armed = true; }
+     if (grab && !wish.grab) { wish.fresh.closed = true; wish.fresh.closedAt = hl ? hl.grip : null; wish.fresh.take = armed; }
      if (!grab && wish.grab) { wish.fresh.opened = true; wish.fresh.swing = { v: [...S.v], far: S.far, over: S.over }; }
      if (use) { wish.fresh.use = true; wish.fresh.useAt = hl ? hl.grip : null; }
      wish.grab = grab; wish.use = use;
@@@ -188,10 -201,8 +210,10 @@@ export function makeSource({ input, bod
      // prompt for it is then the map's own fix words and the seconds left
      byHand: fix ? (code) => fix.byHand(code) : undefined,
      // a night starts with the flashlight on, the tablet down, standing (as on the keyboard)
-     start(seed) { phaseWas = 'free'; owed = null; hung = false; wish.flashlight = true; wish.tablet = false; wish.crouch = false; Object.assign(wish.fresh, { use: false, closed: false, opened: false, cam: false, swing: null, closedR: false, useAt: null, closedAt: null }); onStart?.(seed); },
 -    start(seed) { phaseWas = 'free'; wish.flashlight = true; wish.tablet = false; wish.crouch = false; Object.assign(wish.fresh, { use: false, closed: false, take: false, opened: false, cam: false, swing: null, closedR: false, useAt: null, closedAt: null }); onStart?.(seed); },
++    start(seed) { phaseWas = 'free'; owed = null; hung = false; wish.flashlight = true; wish.tablet = false; wish.crouch = false; Object.assign(wish.fresh, { use: false, closed: false, take: false, opened: false, cam: false, swing: null, closedR: false, useAt: null, closedAt: null }); onStart?.(seed); },
      stop() {},
 +    // (R413, the lead's mail 685) the headset comes on or goes off: no swing and no letting-go is owed from before
 +    reset() { owed = null; hung = false; },
      // b: the game's body state (x, z, yaw, pitch, phase, holding, focus, cam). Asked once every body step.
      read(b) {
        // Once the body is in a hiding spot the flashlight is switched off, as a person hiding would, and as the keys do
@@@ -252,28 -263,12 +281,28 @@@
        // (a hand that closed and opened again between two steps of the game: the thing is taken in this step and let go in the next)
        const still = { v: [0, 0, 0], far: 0, over: 0 }, open = owed ?? (f.opened ? f.swing ?? still : null);
        owed = f.opened && i.grab ? f.swing ?? still : null;
 -      if (open && b.holding >= 0) {
 +      const taking = i.grab ? hands.offered(closedAt) : -1;
 +      // (R413, a TRIAL for the lead's mail 852; the night's contract of mails 816 and 846) `want`: with its grab the hand says
 +      // which thing it was offered where it closed: that thing's number in the body's makers, from 0 (hands.offered, the
 +      // same question the grab itself was asked a few lines up). The body, its feet moved, still makes its own choice;
 +      // `want` can only refuse it: where the body's choice is no longer that very thing, nothing is taken at this step, and
 +      // nothing later either (the grab is the closing itself, told once: a grip kept closed asks nothing again). Nothing
 +      // here picks a thing or changes the body's choice. With no grab the intent has no `want` at all (left out, not
 +      // undefined). A grab is never told without an offer, so the number is never one the hand was not offered.
 +      if (i.grab) i.want = taking;
 +      if (at && (full || taking >= 0)) i.held = hands.footAt(at, full ? b.holding : taking);
 +      // (R413, the lead's mail 685) With no left hand at this step nothing is thrown or let fall: the thing stays with the body
 +      // (the rules hold it beside the body), the swing is forgotten, and no place is told. When the hand is back: closed, the
 +      // thing is kept; open, it is let fall once, still, from where it hangs then.
 +      if (!at) { if ((open || hung) && full) hung = true; owed = null; }
 +      else if (hung && full) { if (!wish.grab) i.throw = { dir: [0, -1, 0], speed: 0 }; hung = false; if (i.throw) thrown = { ...i.throw, from: i.hand, foot: i.held, far: 0, over: 0, thing: b.holding }; }
 +      else if (open && full) {
          const w = open, speed = Math.hypot(w.v[0], w.v[1], w.v[2]) * XR.swing.gain;
          i.throw = speed > 1e-3 ? { dir: wayOf(w.v), speed } : { dir: [0, -1, 0], speed: 0 };
 -        thrown = { ...i.throw, from: i.hand, far: w.far, over: w.over, thing: b.holding };
 +        thrown = { ...i.throw, from: i.hand, foot: i.held, far: w.far, over: w.over, thing: b.holding };
        }
 +      if (!full) hung = false;
-       f.use = f.closed = f.opened = f.cam = f.closedR = false; f.swing = f.useAt = f.closedAt = null;
+       f.use = f.closed = f.take = f.opened = f.cam = f.closedR = false; f.swing = f.useAt = f.closedAt = null;
        asked++; last = i;
        return i;
      },
```
