// The emulated left hand doing a fix by hand (src/xr/fix.js), for tools/xrfix.mjs and tools/xrhands.mjs.
// Not a check of its own: `installHand(page, headY)` puts `window.__fx` on a page that carries the emulated headset
// (window.__headset) and the game's test door (window.__gameXR), and the two tools ask it.
//
// Everything here goes through the emulator's controller and the game's own state: the hand is PUT where the tool wants it
// (the controller's place in the play space), the game is asked where it then HAS the hand (state().fix.hand: the middle of
// the grip, the end of the first finger), and the difference is put right. Nothing reaches into the game.
export async function installHand(page, headY) {
  await page.evaluate((headY) => {
    const X = window.__gameXR, H = window.__headset, C = H.controllers.left;
    const fault = (code) => window.__game.night().faults.find((q) => q.code === code) ?? null;
    const piece = (code, st = X.state()) => st.fix.pieces[code];
    // from the place the controller is put at to where the game has the hand's point (found once a point, hand())
    const off = { grip: [0, 0, 0], tip: [0, 0, 0] };
    const put = (which, x, y, z) => {
      const st = X.state(), ry = (st.rig.yaw * Math.PI) / 180, c = Math.cos(ry), s = Math.sin(ry), o = off[which], dx = x - o[0] - st.rig.x, dz = z - o[2] - st.rig.z;
      C.position.set(c * dx - s * dz, y - o[1] - st.rig.y, s * dx + c * dz);
    };
    // a point of the left hand ('grip': the middle of its grip, 'tip': the end of its first finger) at a point of the world: put, read back, put right
    const hand = async (which, x, y, z) => {
      put(which, x, y, z); let q = await X.after(1);
      for (let k = 0; k < 3 && q.fix.hand; k++) {
        const g = q.fix.hand[which], e = [g[0] - x, g[1] - y, g[2] - z]; if (Math.hypot(...e) < 5e-4) break;
        off[which] = off[which].map((v, i) => v + e[i]); put(which, x, y, z); q = await X.after(1);
      }
      return q;
    };
    // the lit button of a fault with buttons, and a point `depth` m in from the middle of its face (less than 0: in front of it), `aside` m to its right
    const lit = (code, st) => { const p = piece(code, st); return p.buttons[Math.max(0, p.turn)]; };
    const inFrom = (p, b, depth, aside = 0) => [b.face[0] - p.out[0] * depth + p.out[1] * aside, b.face[1], b.face[2] - p.out[1] * depth - p.out[0] * aside];
    window.__fx = {
      fault, piece, put, hand, lit, inFrom,
      // the right hand, held low at the right, points the flashlight at a point of the world, so that the piece is seen in the picture
      light: (x, y, z) => {
        const st = X.state(), ry = (st.rig.yaw * Math.PI) / 180, c = Math.cos(ry), s = Math.sin(ry), dx = x - st.rig.x, dz = z - st.rig.z;
        const at = [0.24, headY - 0.42, -0.26], d = [c * dx - s * dz - at[0], y - st.rig.y - at[1], s * dx + c * dz - at[2]];
        const yw = Math.atan2(-d[0], -d[2]) / 2, pt = Math.atan2(d[1], Math.hypot(d[0], d[2])) / 2, R = H.controllers.right;
        R.position.set(...at); R.quaternion.set(Math.cos(yw) * Math.sin(pt), Math.sin(yw) * Math.cos(pt), -Math.sin(yw) * Math.sin(pt), Math.cos(yw) * Math.cos(pt));
      },
      // the body stood at a place (the game's own test door), the head over it looking `look` degrees, tipped `pitch` degrees
      stand: async (x, z, look, pitch) => {
        const p = ((pitch ?? 0) * Math.PI) / 360;
        H.position.set(0, headY, 0); H.quaternion.set(Math.sin(p), 0, 0, Math.cos(p));
        if (!X.place(x, z, look)) return null; return X.after(2);
      },
      // waits `secs` of the night with nothing changed
      wait: async (secs) => { let st = X.state(); const end = st.step + Math.round(secs * 60); while (st.step < end && st.phase === 'night') st = await X.after(1); return { st, t: window.__game.night().t }; },
      // The hand works the piece, a picture at a time, until the fault is fixed, or the rules have counted `upTo` seconds of
      // work on it, or `most` steps have gone. `shotAt`: the share of the count at which one picture is taken.
      //   a lever: the grip is put `lead` m over the middle of the handle as the lever was drawn in the picture before
      //   buttons: the tip of the first finger is put `depth` m into the lit button, as it was lit in the picture before
      //   follow false: the hand stays where it is
      work: async ({ code, lead = 0.02, depth = 0.01, follow = true, most, upTo, shotAt, type }) => {
        let st = X.state(), f = fault(code), shot = null; const end = st.step + most, t0 = window.__game.night().t;
        let used = 0, pictures = 0, farMost = 0; const lits = [];
        while (st.step < end && st.phase === 'night' && f && f.fixedAt < 0 && !(upTo != null && f.worked >= upTo - 1e-9)) {
          const p = piece(code, st);
          if (follow && p.kind === 'lever') put('grip', p.handle[0], p.handle[1] + lead, p.handle[2]);
          if (follow && p.kind === 'buttons') put('tip', ...inFrom(p, lit(code, st), depth));
          st = await X.after(1); f = fault(code); pictures++;
          const q = piece(code, st);
          if (st.intent?.use) used++;
          if (q.far != null) farMost = Math.max(farMost, q.far);
          if (q.turn >= 0 && q.pressed === q.turn && !lits.includes(q.turn)) lits.push(q.turn);          // the buttons that were lit and pressed, in their order
          if (shotAt != null && !shot && (q.kind === 'lever' ? q.share : q.target) >= shotAt) shot = { ...(await X.picture(type, 0.88)), share: q.share, worked: f.worked };
        }
        return { st, fault: f, t0, t1: window.__game.night().t, shot, used, pictures, farMost, lits };
      },
      // The whole fix as a player has to do it, whatever the kind (tools/xrhands.mjs: one of the twelve). `spare`: seconds over
      // the fault's own before it gives up. Says: fixed, the seconds from the first touch to fixed, how far out the hand was held
      doFix: async (code, spare) => {
        let st = X.state(); const p = piece(code, st), secs = fault(code).secs, tTouch = window.__game.night().t;
        if (p.kind === 'lever') { st = await hand('grip', ...p.handle); C.setButtonValueImmediate('squeeze', 1); }
        else st = await hand('tip', ...inFrom(p, lit(code, st), 0.01));
        const p1 = piece(code, st), far = p.kind === 'lever' ? p1.far : p1.buttons[Math.max(0, p1.turn)].side;
        const at = st.fix.hand?.[p.kind === 'lever' ? 'grip' : 'tip'], out = at ? Math.hypot(at[0] - st.game.x, at[2] - st.game.z) : null, t0 = p.kind === 'lever' ? window.__game.night().t : tTouch;
        const w = await window.__fx.work({ code, most: (secs + spare) * 60 });
        if (p.kind === 'lever') C.setButtonValueImmediate('squeeze', 0);
        else put('tip', ...inFrom(p, lit(code, w.st), -0.1));
        const end = await X.after(1), f = fault(code);
        return { secs, kind: p.kind, fixed: f.fixedAt >= 0, took: f.fixedAt >= 0 ? f.fixedAt - t0 : null, out, far, end };
      },
    };
  }, headY);
}
