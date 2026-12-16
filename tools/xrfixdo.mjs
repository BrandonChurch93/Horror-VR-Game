// The emulated hands doing a fix by hand (src/xr/fix.js), for tools/xrfix.mjs and tools/xrhands.mjs.
// Not a check of its own: `installHand(page, headY)` puts `window.__fx` on a page that carries the emulated headset
// (window.__headset) and the game's test door (window.__gameXR), and the two tools ask it.
//
// Everything here goes through the emulator's controllers and the game's own state: a hand is PUT where the tool wants it
// (the controller's place and turn in the play space), the game is asked where it then HAS the hand (state().fix.hand: the
// middle of the left grip, the end of its first finger; state().fix.right: the middle of the right grip), and the
// difference is put right. Nothing reaches into the game.
// over: the flashlight is in the left hand (the settings board, `hands.light`): the RIGHT controller is then the hand that
// uses and fixes, and the left the hand of the flashlight. Below "left" is the hand that fixes, as it is in src/xr/.
export async function installHand(page, headY, over = false) {
  await page.evaluate(([headY, over]) => {
    const X = window.__gameXR, H = window.__headset, C = over ? H.controllers.right : H.controllers.left, CR = over ? H.controllers.left : H.controllers.right;
    const fault = (code) => window.__game.night().faults.find((q) => q.code === code) ?? null;
    const piece = (code, st = X.state()) => st.fix.pieces[code];
    // the part of a piece the count is in (a fault that is not broken: its first)
    const part = (p) => p.parts[Math.max(0, p.turn)];
    // from the place a controller is put at to where the game has the hand's point (found once a point, hand())
    const off = { grip: [0, 0, 0], tip: [0, 0, 0], right: [0, 0, 0] };
    let home = null;                         // where the hand that uses was held before it went to the edge of a hiding spot (hide, handBack)
    const rig = () => { const st = X.state(), ry = (st.rig.yaw * Math.PI) / 180; return { st, c: Math.cos(ry), s: Math.sin(ry) }; };
    // which: 'grip' (the middle of the left grip), 'tip' (the end of the left first finger), 'right' (the middle of the right grip)
    const put = (which, x, y, z) => {
      const { st, c, s } = rig(), o = off[which], dx = x - o[0] - st.rig.x, dz = z - o[2] - st.rig.z;
      (which === 'right' ? CR : C).position.set(c * dx - s * dz, y - o[1] - st.rig.y, s * dx + c * dz);
    };
    const has = (q, which) => (which === 'right' ? q.fix.right?.grip : q.fix.hand?.[which]);
    // a point of a hand at a point of the world: put, read back, put right
    const hand = async (which, x, y, z) => {
      put(which, x, y, z); let q = await X.after(1);
      for (let k = 0; k < 3 && has(q, which); k++) {
        const g = has(q, which), e = [g[0] - x, g[1] - y, g[2] - z]; if (Math.hypot(...e) < 5e-4) break;
        off[which] = off[which].map((v, i) => v + e[i]); put(which, x, y, z); q = await X.after(1);
      }
      return q;
    };
    // the lit button of a fault with buttons, and a point `depth` m in from the middle of its face (less than 0: in front of it), `aside` m to its right
    const lit = (code, st) => part(piece(code, st));
    const inFrom = (p, b, depth, aside = 0) => [b.face[0] - p.out[0] * depth + p.out[1] * aside, b.face[1], b.face[2] - p.out[1] * depth - p.out[0] * aside];
    // a point `out` m out from the wall in front of a point of a piece
    const before = (p, at, out) => [at[0] + p.out[0] * out, at[1], at[2] + p.out[1] * out];
    // The left hand's turn: `cw` degrees clockwise, as one who looks at the wall of piece p sees it, from the turn it had
    // when it last took a knob (`rest`): a turn about the line that stands out from the wall. A knob of the night's own
    // (a key, a tap handle) says the line it turns about itself (`axis`, in the world, pointing at the one who turns it)
    let rest = [C.quaternion.x, C.quaternion.y, C.quaternion.z, C.quaternion.w];
    const roll = (p, cw) => {
      const n = part(p).kind === 'knob' && part(p).axis ? part(p).axis : [p.out[0], 0, p.out[1]];
      const { c, s } = rig(), ax = c * n[0] - s * n[2], az = s * n[0] + c * n[2], h = (-cw * Math.PI) / 360, q = [ax * Math.sin(h), n[1] * Math.sin(h), az * Math.sin(h), Math.cos(h)], b = rest;
      C.quaternion.set(q[3] * b[0] + q[0] * b[3] + q[1] * b[2] - q[2] * b[1], q[3] * b[1] - q[0] * b[2] + q[1] * b[3] + q[2] * b[0], q[3] * b[2] + q[0] * b[1] - q[1] * b[0] + q[2] * b[3], q[3] * b[3] - q[0] * b[0] - q[1] * b[1] - q[2] * b[2]);
      return cw;
    };
    // a point of a wheel's rim: `a` degrees clockwise from its top, `more` m outside the rim
    const rim = (p, w, a, more = 0) => { const q = (a * Math.PI) / 180, right = Math.sin(q) * (w.r + more), up = Math.cos(q) * (w.r + more); return [w.centre[0] + p.out[1] * right, w.centre[1] + up, w.centre[2] - p.out[0] * right]; };
    // the right hand, wherever it is held, points the flashlight at a point of the world
    const aim = (x, y, z) => {
      const { st, c, s } = rig(), dx = x - st.rig.x, dz = z - st.rig.z, at = [CR.position.x, CR.position.y, CR.position.z];
      const d = [c * dx - s * dz - at[0], y - st.rig.y - at[1], s * dx + c * dz - at[2]];
      const yw = Math.atan2(-d[0], -d[2]) / 2, pt = Math.atan2(d[1], Math.hypot(d[0], d[2])) / 2;
      CR.quaternion.set(Math.cos(yw) * Math.sin(pt), Math.sin(yw) * Math.cos(pt), -Math.sin(yw) * Math.sin(pt), Math.cos(yw) * Math.cos(pt));
    };
    // where the hands took a wheel (degrees clockwise from its top): the left at 9 o'clock, the right at 3
    const TOOK = { left: -90, right: 90 };
    const LEAD = 6;       // degrees a following hand is ahead of a knob or a wheel
    // a thing on a way of its own (a leaf, a thing that slides): the handle's place at a share of its way, from the 17 places the game gives
    const wayAt = (t, share) => { const n = t.way.length - 1, k = Math.min(n, Math.max(0, share * n)), i = Math.min(n - 1, Math.floor(k)), f = k - i; return t.way[i].map((v, j) => v + (t.way[i + 1][j] - v) * f); };
    const moves = (k) => k === 'leaf' || k === 'slide' || k === 'handle';      // handle: a handle of the night's own that goes round its part's axis (a room's door)
    // a handset: the place at the ear the emulated hand holds it at (0.12 m to the left of the middle of the head, as one who looks at
    // the wall has left), and the place a share of the way from one point to another
    const earOf = (p, t) => [t.ear[0] - p.out[1] * 0.12, t.ear[1] - 0.03, t.ear[2] + p.out[0] * 0.12];
    const between = (a, b, k) => a.map((v, i) => v + (b[i] - v) * Math.min(1, Math.max(0, k)));
    const AHEAD = 0.34;   // the share of its way a hand with a handset is ahead of the count
    // The first touch of the part the count is in, as a player makes it. Says the state after it.
    // `touchedAt`: the night's clock at the touch (a grip: when it closes; a finger: when it sets out for the button)
    const touch = async (code) => {
      const st = X.state(), p = piece(code, st), t = part(p), clock = () => window.__game.night().t;
      window.__fx.touchedFor = { code, turn: p.turn };      // the part this touch is for (see work)
      if (t.kind === 'lever') { await hand('grip', ...t.handle); window.__fx.touchedAt = clock(); C.setButtonValueImmediate('squeeze', 1); return X.state(); }
      if (t.kind === 'button') { window.__fx.touchedAt = clock(); return hand('tip', ...inFrom(p, t, 0.01)); }
      if (t.kind === 'knob') { rest = [C.quaternion.x, C.quaternion.y, C.quaternion.z, C.quaternion.w]; await hand('grip', ...before(p, t.at, 0.03)); window.__fx.touchedAt = clock(); C.setButtonValueImmediate('squeeze', 1); return X.after(1); }
      if (moves(t.kind)) { await hand('grip', ...t.handle); window.__fx.touchedAt = clock(); C.setButtonValueImmediate('squeeze', 1); return X.after(1); }
      if (t.kind === 'handset') { await hand('grip', ...t.home); window.__fx.touchedAt = clock(); C.setButtonValueImmediate('squeeze', 1); return X.after(1); }
      await hand('grip', ...rim(p, t, TOOK.left)); await hand('right', ...rim(p, t, TOOK.right)); aim(...before(p, t.centre, -0.2));
      window.__fx.touchedAt = clock(); C.setButtonValueImmediate('squeeze', 1); CR.setButtonValueImmediate('squeeze', 1);
      return X.after(1);
    };
    // the hands let the part go (kind: the kind of the part they were at)
    const release = async (code, kind) => {
      const st = X.state(), p = piece(code, st), t = part(p);
      window.__fx.touchedFor = null;
      if (kind === 'button') { const b = p.parts.find((q) => q.kind === 'button'); put('tip', ...inFrom(p, b, -0.1)); }
      else { C.setButtonValueImmediate('squeeze', 0); if (kind === 'wheel') CR.setButtonValueImmediate('squeeze', 0); if (kind === 'knob') roll(p, 0); }
      return X.after(1);
    };
    // the hands go on with the part the count is in, as it was drawn in the picture before
    const follow = (p, { lead = 0.02, depth = 0.01, ahead = LEAD } = {}) => {
      const t = part(p), g = t.sweep < 0 ? -1 : 1;
      if (t.kind === 'lever') put('grip', t.handle[0], t.handle[1] + lead, t.handle[2]);
      else if (t.kind === 'button') put('tip', ...inFrom(p, t, depth));
      else if (t.kind === 'knob') { put('grip', ...before(p, t.at, 0.03)); roll(p, t.wanted + g * ahead); }
      else if (t.kind === 'wheel') {
        // each hand from where it took the rim (where it is, less the way it has gone since), as far as the wheel has come since
        for (const [which, h] of [['grip', t.left], ['right', t.right]]) if (h.held) put(which, ...rim(p, t, h.at - h.travel + h.wanted + g * ahead));      // a hand that does not hold stays where it is
        aim(...before(p, t.centre, -0.2));
      }
      // a leaf, a thing that slides: the grip `lead` m further along the way than the handle was drawn
      // (a part of the night's that goes back by itself, the handset of J2: than the place the count is at on its way, `goal`)
      else if (moves(t.kind)) put('grip', ...wayAt(t, Math.min(1, (t.goal ?? t.local) + lead / t.length)));
      // a handset: on the way to the ear, at the ear, on the way back to the hook, as the count's stage says, a third of the way ahead of it
      else if (t.kind === 'handset' && t.held && t.ear) {
        const ear = earOf(p, t);
        put('grip', ...(t.stage === 'listen' ? ear : t.stage === 'lift' ? between(t.home, ear, (t.want ?? 0) + AHEAD) : between(ear, t.home, (t.want ?? 0) + AHEAD)));
      }
    };
    window.__fx = {
      fault, piece, part, put, hand, lit, inFrom, before, roll, rim, aim, touch, release, TOOK, LEAD, wayAt, earOf,
      touched: () => window.__fx.touchedAt,
      // the right hand, held low at the right, points the flashlight at a point of the world, so that the piece is seen in the picture
      light: (x, y, z) => { CR.position.set(over ? -0.24 : 0.24, headY - 0.42, -0.26); aim(x, y, z); },
      // the body stood at a place (the game's own test door), the head over it looking `look` degrees, tipped `pitch` degrees
      stand: async (x, z, look, pitch) => {
        const p = ((pitch ?? 0) * Math.PI) / 360;
        H.position.set(0, headY, 0); H.quaternion.set(Math.sin(p), 0, 0, Math.cos(p));
        if (!X.place(x, z, look)) return null; return X.after(2);
      },
      // waits `secs` of the night with nothing changed
      wait: async (secs) => { let st = X.state(); const end = st.step + Math.round(secs * 60); while (st.step < end && st.phase === 'night') st = await X.after(1); return { st, t: window.__game.night().t }; },
      // The hands work the piece, a picture at a time, until the fault is fixed, or the rules have counted `upTo` seconds of
      // work on it, or `most` steps have gone. `shotAt`: the share of the count at which one picture is taken.
      //   a lever: the grip is put `lead` m over the middle of the handle as the lever was drawn in the picture before
      //   buttons: the tip of the first finger is put `depth` m into the lit button, as it was lit in the picture before
      //   a knob: the grip stays at it and the hand is turned as far as the knob has come since it was taken, and `ahead` degrees more
      //   a wheel: each hand goes round the rim as far as the wheel has come since it took it, and `ahead` degrees more
      //   a leaf, a thing that slides: the grip is put `lead` m further along the handle's way than the handle was drawn in the picture before
      //   a handset: the grip is put on the way from the hook to the ear, at the ear, or on the way back, as the count's stage says
      //   when the count goes over into a part of another kind (a button, then a dial), the hand lets go and takes the new part
      //   follow false: the hands stay where they are
      work: async ({ code, lead = 0.02, depth = 0.01, ahead = LEAD, follow: go = true, most, upTo, shotAt, type }) => {
        let st = X.state(), f = fault(code), shot = null; const end = st.step + most, t0 = window.__game.night().t;
        // the part the hand is at: the one its last touch was for. The rules count four times a second, and a count may fall
        // in the one picture between the touch and here and end that part (seen on Dec 15: J7, the door's last quarter second):
        // the hand is then still on the part that is done, and lets it go for the next one in the first picture below, as it
        // does when a part ends later
        const tf = window.__fx.touchedFor, turn0 = piece(code, st).turn;
        let used = 0, pictures = 0, farMost = 0, turnWas = go && tf && tf.code === code && tf.turn >= 0 ? tf.turn : turn0, rolled = 0, beamMost = 0, dark = 0, beam0 = null, beam1 = null, earLeast = null, carried = 0, wayOff = 0; const lits = [], took = [], stages = [], inMost = [], wentMost = [];
        while (st.step < end && st.phase === 'night' && f && f.fixedAt < 0 && !(upTo != null && f.worked >= upTo - 1e-9)) {
          const p = piece(code, st);
          if (go && p.turn !== turnWas && turnWas >= 0 && p.turn >= 0) {
            const was = p.parts[turnWas].kind, now = part(p).kind;
            if (was !== 'button' || now !== 'button') { await release(code, was); st = await touch(code); took.push({ part: p.turn, kind: now, t: window.__game.night().t, worked: fault(code).worked }); }
          }
          turnWas = p.turn;
          if (go) follow(piece(code, st), { lead, depth, ahead });
          // (J7) a part of the room's own that the hand goes with along a long way (the case door): the right hand keeps the
          // flashlight on its handle as it goes, so that the picture shows it; else the light stays where the fault began
          { const pn = piece(code, st), tn = pn.adopted && pn.turn >= 0 ? part(pn) : null; if (go && tn?.kind === 'handle' && tn.handle) aim(...tn.handle); }
          st = await X.after(1); f = fault(code); pictures++;
          const q = piece(code, st), t = part(q);
          if (st.intent?.use) used++;
          if (t.far != null) farMost = Math.max(farMost, t.far);
          if (t.kind === 'wheel') farMost = Math.max(farMost, t.left.far ?? 0, t.right.far ?? 0);
          // a knob: the hand turns about the middle of its own grip, as a wrist does: the controller's place is put right for the turn it now has
          if (go && t.kind === 'knob' && st.fix.hand) { const w = before(q, t.at, 0.03), g = st.fix.hand.grip; off.grip = off.grip.map((v, i) => v + g[i] - w[i]); }
          if (t.turned != null) rolled = Math.abs(t.turned) > Math.abs(rolled) ? t.turned : rolled;
          // a handset: the stages in which the hand's doing counted, in their order; how near the head the hand came; how far from its hook the handset was drawn
          if (t.kind === 'handset') {
            if (st.intent?.use && !stages.includes(t.stage)) stages.push(t.stage);
            if (t.held && t.toEar != null) earLeast = earLeast == null ? t.toEar : Math.min(earLeast, t.toEar);
            carried = Math.max(carried, Math.hypot(t.at[0] - t.home[0], t.at[1] - t.home[1], t.at[2] - t.home[2]));
          }
          { const b = st.intent?.beam?.from, g = st.fix.right?.grip; if (b && g) { beamMost = Math.max(beamMost, Math.hypot(b[0] - g[0], b[1] - g[1], b[2] - g[2])); beam0 ??= [...b]; beam1 = [...b]; } if (!st.game.torch) dark++; }      // the flashlight: how far its light starts from the right grip; pictures with it off
          // a handle of the night's own: how far along its way each was seen at most (a share), and how far the night had it from the way counted for it, m
          q.parts.forEach((b, i) => { if (b.kind === 'handle' && b.way) { wentMost[i] = Math.max(wentMost[i] ?? 0, b.local); const w = wayAt(b, b.local); wayOff = Math.max(wayOff, Math.hypot(w[0] - b.handle[0], w[1] - b.handle[1], w[2] - b.handle[2])); } });
          q.parts.forEach((b, i) => { if (b.kind === 'button') inMost[i] = Math.max(inMost[i] ?? 0, b.push ?? 0); });      // how far in each button was seen at most, m
          if (q.turn >= 0 && (t.kind !== 'button' ? st.intent?.use : q.pressed === q.turn) && !lits.includes(q.turn)) lits.push(q.turn);          // the parts that were lit and worked, in their order
          if (shotAt != null && !shot && (q.kind === 'buttons' ? q.target : q.share) >= shotAt) shot = { ...(await X.picture(type, 0.88)), share: q.share, worked: f.worked, ...(window.__fxBoards ? { boards: window.__fxBoards() } : {}) };      // with xrfix --boards: the boards' own drawings too
        }
        return { st, fault: f, t0, t1: window.__game.night().t, late: go && tf && tf.code === code && tf.turn >= 0 && tf.turn !== turn0, shot, used, pictures, farMost, lits, took, rolled, beamMost, dark, beam0, beam1, stages, earLeast, carried, inMost, wentMost, wayOff };
      },
      // Hiding by hand (src/xr/way.js): the hand that uses does what the edge in play asks (state().way.cur, the edge of the
      // spot the game has in front of the body, or inside a spot the edge for getting out): open to the edge, the grip closed
      // there, then along the edge's way a little further than it asks, in `per` pictures. With `full` (a thing in the hand)
      // the trigger in the grip's place. It comes back at the picture the game was given its one `use`, with the hand still
      // closed (`release` false), or lets go first (the default) and is then put back where and how it was held before, in the
      // headset's own space (handBack(); a tool that asked for `release` false calls it itself once it has let go).
      // Answers { did: the game was given the use, code, mode ('in', 'out'), kind ('shut', 'soft', 'take'), far: how far the
      // hand was from the edge when it closed, m, st: the state after }
      hide: async ({ full = false, per = 6, release: open = true } = {}) => {
        let st = X.state(); const w = st.way?.cur; if (!w) return { did: false, why: 'no edge in play', st };
        const id = full ? 'trigger' : 'squeeze', n0 = st.way.pulses, done = (q) => q.way.pulses > n0;
        home = { p: [C.position.x, C.position.y, C.position.z], q: [C.quaternion.x, C.quaternion.y, C.quaternion.z, C.quaternion.w] };
        C.setButtonValueImmediate(id, 0); await hand('grip', ...w.handle); st = await X.after(1);
        const g = st.fix.hand?.grip, far = g ? Math.hypot(g[0] - w.handle[0], g[1] - w.handle[1], g[2] - w.handle[2]) : null;
        C.setButtonValueImmediate(id, 1); st = await X.after(1);
        for (let k = 0; k < 3 && !done(st) && !st.way.cur?.held; k++) st = await X.after(1);
        if (w.way) for (let k = 1; k <= per && !done(st); k++) { const d = ((w.need + 0.03) * k) / per; put('grip', w.rest[0] + w.way[0] * d, w.rest[1], w.rest[2] + w.way[2] * d); st = await X.after(1); }
        for (let k = 0; k < 3 && !done(st); k++) st = await X.after(1);
        if (open) { C.setButtonValueImmediate(id, 0); await X.after(1); st = await window.__fx.handBack(); }
        return { did: done(st), code: w.code, mode: w.mode, kind: w.kind, given: !!w.given, at: [...w.rest], far, st };      // given: the edge stands at the room's own place for the hand (R354)
      },
      handBack: async () => { if (home) { C.position.set(...home.p); C.quaternion.set(...home.q); home = null; } return X.after(1); },
      // The whole fix as a player has to do it, whatever the kind (tools/xrhands.mjs: one of the twelve). `spare`: seconds over
      // the fault's own before it gives up. Says: fixed, the seconds from the first touch to fixed, how far out the hand was held
      doFix: async (code, spare) => {
        let st = X.state(); const p = piece(code, st), k = part(p).kind, secs = fault(code).secs;
        st = await touch(code);
        const t1 = part(piece(code, st)), far = k === 'button' ? t1.side : k === 'wheel' ? Math.max(t1.left.far, t1.right.far) : t1.far;
        const at = st.fix.hand?.[k === 'button' ? 'tip' : 'grip'], out = at ? Math.hypot(at[0] - st.game.x, at[2] - st.game.z) : null, t0 = window.__fx.touchedAt;
        const w = await window.__fx.work({ code, most: (secs + spare) * 60 });
        // every part of the fault is let go, the last one last: a fixed fault names no part of its own (its count is in none), and
        // a grip left closed on a dial (J3) closes on nothing at the next fault (a wheel is taken by a grip that closes ON its rim)
        let end = null; for (const kind of [...new Set(piece(code, w.st).parts.map((q) => q.kind))]) end = await release(code, kind);
        const f = fault(code);
        return { secs, kind: p.kind, fixed: f.fixedAt >= 0, took: f.fixedAt >= 0 ? f.fixedAt - t0 : null, out, far, end };
      },
    };
  }, [headY, over]);
}
