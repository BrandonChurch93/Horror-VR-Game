// The flow, by hand: the title with the name; a click starts the night; W, A, S and D move; the mouse turns; Shift runs and
// Ctrl sneaks, each at its speed in config/rules.json (metres a second, measured over steps of the rules); C crouches and
// stands; F turns the flashlight off and on; Tab lifts the tablet and lowers it.
// What should happen is taken from kit/02-SUBJECT.md ("The player") and config/rules.json (player, hand), not from the game's code.
import { openPage, makeLines, tries, round, rules, map, DT, longRun, openPlace } from './play-lib.mjs';

export const kind = 'flow';
export async function run(ctx, opt = {}) {
  const look = opt.look ?? 'quick', seed = opt.seed ?? 1;
  const L = makeLines(kind), { line } = L;
  const RUN = longRun(), OPEN = openPlace();
  const east = [1, 0];                                           // the way the player is made to face for the walks

  // ---- night A: the title, the start, the feet, the mouse, the three speeds ----
  let P = await openPage(ctx, seed, look);
  const t0 = await P.screen();
  const words = await P.G(() => document.getElementById('screens')?.innerText ?? '');
  line('title', 'the title is up, with the name', t0.title === true && t0.phase === 'title' && words.includes('Horror VR Game'), { phase: t0.phase, name: words.includes('Horror VR Game'), startLine: words.includes('Click to start the night'), keysListed: ['W A S D', 'Shift', 'Ctrl', 'C: crouch', 'F: flashlight', 'E: use', 'Tab: tablet', '1 to 9'].filter((k) => words.includes(k)).length + ' of 8' });
  if (opt.shots) await P.shot('flow-title');

  const started = await P.start();
  const first = (await P.record())[0] ?? null, n0 = await P.night();
  const atDesk = first && Math.hypot(first.x - map.start.x, first.z - map.start.y) < 0.05;
  line('start', 'a click starts the night, at the desk in the Security office, flashlight on, tablet down', started && !!atDesk && n0.player.room === map.start.room && first.player.tablet === false,
    { phase: n0.phase, at: first && [round(first.x), round(first.z)], desk: [map.start.x, map.start.y], room: n0.player.room, flashlightAtStep1: first?.player.flashlight, flashlightNow: n0.player.flashlight, tablet: first?.player.tablet, clock: n0.clock, pointerLock: await P.G(() => !!document.pointerLockElement) });
  if (opt.shots) await P.shot('flow-start');

  // the feet: stood in the open, facing east; each key is held until the record shows two steps of walking
  const dirs = { KeyW: ['W', 'forward', [1, 0]], KeyS: ['S', 'back', [-1, 0]], KeyA: ['A', 'left', [0, -1]], KeyD: ['D', 'right', [0, 1]] };
  for (const [code, [name, way, want]] of Object.entries(dirs)) {
    const r = await tries(async (k) => {
      const stood = await P.put(OPEN.x, OPEN.z, OPEN.x + east[0], OPEN.z + east[1]);
      await P.steps(1);
      const a = await P.last();
      await P.down(code);
      const hit = await P.until((e, f) => e.step > f && e.player.pace === 'walk', a.step, 8 * k);
      if (hit) await P.steps(1);
      await P.up(code);
      await P.until((e) => e.player.pace === 'still', null, 12 * k);
      const b = await P.last();
      const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), along = d > 0 ? (dx * want[0] + dz * want[1]) / d : 0;
      return { ok: stood && !!hit && d > 0.2 && along > 0.99, metres: round(d), alongWanted: round(along, 3), from: [round(a.x), round(a.z)], to: [round(b.x), round(b.z)] };
    });
    line('key-' + name, `${name} moves ${way}`, r.ok, r);
  }

  // the mouse: 200 pixels to the right, then 100 up
  {
    const a = await P.last();
    const cx = P.size.width / 2, cy = P.size.height / 2;
    await P.page.mouse.move(cx, cy); await P.steps(1);
    const b0 = await P.last();
    await P.page.mouse.move(cx + 200, cy, { steps: 4 });
    const turned = await P.until((e, y) => Math.abs(e.yaw - y) > 1e-4, b0.yaw, 12);
    await P.steps(1); const b1 = await P.last();
    await P.page.mouse.move(cx + 200, cy - 100, { steps: 4 });
    const tilted = await P.until((e, p) => Math.abs(e.pitch - p) > 1e-4, b1.pitch, 12);
    await P.steps(1); const b2 = await P.last();
    const dyaw = b1.yaw - b0.yaw, dpitch = b2.pitch - b1.pitch;
    line('mouse', 'the mouse turns: right turns right, up looks up', !!turned && !!tilted && dyaw < 0 && dpitch > 0,
      { right200px: { yaw: round(dyaw, 4), degrees: round(dyaw * 180 / Math.PI, 1) }, up100px: { pitch: round(dpitch, 4), degrees: round(dpitch * 180 / Math.PI, 1) }, pointerLock: await P.G(() => !!document.pointerLockElement), before: round(a.yaw, 3) });
  }

  // the speeds, over whole steps of the rules, on the longest straight run of the map
  const paces = [['walk', [], rules.player.walk, 'W walks'], ['run', ['ShiftLeft'], rules.player.run, 'Shift runs'], ['sneak', ['ControlLeft'], rules.player.sneak, 'Ctrl sneaks']];
  for (const [pace, mods, want, what] of paces) {
    const r = await tries(async (k) => {
      const stood = await P.put(RUN.x0 + 1, RUN.z, RUN.x0 + 2, RUN.z);
      await P.steps(1);
      const a = await P.last();
      for (const m of mods) await P.down(m);
      await P.down('KeyW');
      const need = 8;                                             // whole steps to measure over: 2 s of game time
      const hit = await P.until((e, f) => e.step > f && e.player.pace !== 'still', a.step, 8 * k);
      if (hit) await P.steps(need + 2);
      await P.up('KeyW'); for (const m of mods) await P.up(m);
      await P.until((e) => e.player.pace === 'still', null, 12 * k);
      if (!hit) return { ok: false, why: 'the feet never moved' };
      const rec = await P.record(hit.step);
      // whole steps only. An entry's pace is how the feet moved since the entry before, so the first and the last moving entry
      // can hold part of a step (the key came down or went up inside it): an entry counts when the one before and the one after moved too
      const speeds = [];
      for (let i = 1; i + 1 < rec.length; i++) if (rec[i].player.pace === pace && rec[i - 1].player.pace === pace && rec[i + 1].player.pace === pace && rec[i].step === rec[i - 1].step + 1) speeds.push(Math.hypot(rec[i].x - rec[i - 1].x, rec[i].z - rec[i - 1].z) / DT);
      const paceSeen = [...new Set(rec.filter((e) => e.player.pace !== 'still').map((e) => e.player.pace))];
      const lo = Math.min(...speeds), hi = Math.max(...speeds), mean = speeds.reduce((s, v) => s + v, 0) / (speeds.length || 1);
      const stepsSound = rec.filter((e) => e.list.some((s) => s.what === 'steps' && s.pace === pace)).length;
      return { ok: stood && speeds.length >= need - 2 && Math.abs(lo - want) < 0.01 * want && Math.abs(hi - want) < 0.01 * want, wanted: want, metresASecond: { mean: round(mean, 3), lowest: round(lo, 3), highest: round(hi, 3) }, wholeSteps: speeds.length, paceInState: paceSeen, stepsNamingThePaceInSounds: stepsSound, run: RUN.room, z: RUN.z };
    });
    line('speed-' + pace, `${what} at ${want} m/s`, r.ok, r);
  }
  const errA = [...P.errors];
  await P.close();

  // ---- night B: crouch, the flashlight, the tablet ----
  P = await openPage(ctx, seed, look);
  await P.start();
  {
    const r = await tries(async (k) => {
      const a = await P.last();
      await P.tap('KeyC');
      const down = await P.until((e) => e.player.crouch === true && Math.abs(e.eye - 1.0) < 0.02, null, 12 * k);
      // crouched, W: how fast
      let speed = null;
      if (down) {
        await P.put(RUN.x0 + 1, RUN.z, RUN.x0 + 2, RUN.z); await P.steps(1);
        const s0 = await P.stepNow();
        await P.down('KeyW'); const hit = await P.until((e, f) => e.step > f && e.player.pace !== 'still', s0, 8 * k); if (hit) await P.steps(6); await P.up('KeyW');
        await P.until((e) => e.player.pace === 'still', null, 12 * k);
        const rec = hit ? await P.record(hit.step) : []; const v = [];
        for (let i = 1; i + 1 < rec.length; i++) if (rec[i].player.pace !== 'still' && rec[i - 1].player.pace !== 'still' && rec[i + 1].player.pace !== 'still') v.push(Math.hypot(rec[i].x - rec[i - 1].x, rec[i].z - rec[i - 1].z) / DT);
        speed = v.length ? round(Math.max(...v), 3) : null;
      }
      await P.tap('KeyC');
      const up = await P.until((e, w) => e.player.crouch === false && Math.abs(e.eye - w) < 0.02, rules.hand.eye, 12 * k);
      return { ok: !!down && !!up, eyeStanding: a.eye, eyeCrouched: down?.eye ?? null, eyeStandingAgain: up?.eye ?? null, wanted: { standing: rules.hand.eye, crouched: rules.hand.crouch }, crouchedWalkMetresASecond: speed, stepsToCrouch: down ? down.step - a.step : null };
    });
    line('crouch', 'C crouches and stands', r.ok, r);
  }
  {
    const r = await tries(async (k) => {
      const a = await P.last();
      await P.tap('KeyF');
      const off = await P.until((e) => e.player.flashlight === false, null, 12 * k);
      const s1 = await P.stepNow();
      if (opt.shots && off) { await P.steps(2); await P.shot('flow-flashlight-off'); }
      await P.tap('KeyF');
      const on = await P.until((e, f) => e.step > f && e.player.flashlight === true, s1, 12 * k);
      if (opt.shots && on) { await P.steps(2); await P.shot('flow-flashlight-on'); }
      return { ok: a.player.flashlight === true && !!off && !!on, before: a.player.flashlight, stepsToOff: off ? off.step - a.step : null, stepsToOn: on ? on.step - s1 : null };
    });
    line('flashlight', 'F turns the flashlight off and on', r.ok, r);
  }
  {
    const r = await tries(async (k) => {
      const a = await P.last();
      await P.tap('Tab');
      const up = await P.until((e) => e.player.tablet === true, null, 12 * k);
      const shown = (await P.screen()).tablet;
      const s1 = await P.stepNow();
      if (opt.shots && up) { await P.steps(3); await P.shot('flow-tablet-up'); }
      await P.tap('Tab');
      const down = await P.until((e, f) => e.step > f && e.player.tablet === false, s1, 12 * k);
      await P.steps(4);
      const gone = (await P.screen()).tablet;
      return { ok: a.player.tablet === false && !!up && shown === true && !!down && gone === false, stepsToLift: up ? up.step - a.step : null, onScreenWhenUp: shown, stepsToLower: down ? down.step - s1 : null, onScreenWhenDown: gone };
    });
    line('tablet', 'Tab lifts the tablet and lowers it', r.ok, r);
  }
  // ---- the sounds that came with `night-05`, as src/game/SOUNDS.md lists them (the hour is in the dawn lines: it needs two minutes of the night) ----
  {
    const whole = await P.record(0), cloth = whole.flatMap((e) => [].concat(e.sounds.cloth ?? []).map((c) => c.why));
    line('sound-cloth', 'crouching and standing each put `cloth` in the step\'s list of sounds', cloth.includes('crouch') && cloth.includes('stand'), { clothInTheNight: cloth });
    // in a hiding spot: `heartbeat` with hiding true and `breath` held, every step; `cloth` on the way in and out
    const T = await P.things(), shut = (await P.night()).hides.shut, h = T.hides.find((q) => !shut.includes(q.code));
    const s0 = await P.stepNow();
    await P.put(h.node[0], h.node[1], h.x, h.z);
    await P.screenIs(() => window.__game.screen().prompt.length > 0, null, 8);
    await P.tap('KeyE');
    const inn = await P.until((e, c) => e.player.hidden === c && !e.player.gettingIn, h.code, 16, s0);
    let m = { spot: h.code, hidden: !!inn };
    if (inn) {
      await P.steps(8);
      const s1 = await P.stepNow();
      await P.tap('KeyE');
      const out = await P.until((e) => !e.player.hidden && !e.player.gettingOut && !e.player.gettingIn, null, 16, s1 + 1);
      await P.steps(4);
      const rec = await P.record(s0), inside = rec.filter((e) => e.step > inn.step && e.step <= s1 && e.player.hidden === h.code);
      const one = (v) => [].concat(v ?? [])[0];
      const after = out ? rec.filter((e) => e.step > out.step + 1) : [];
      m = { ...m, stepsInside: inside.length, withHeartbeatHiding: inside.filter((e) => one(e.sounds.heartbeat)?.hiding === true).length, withBreathHeld: inside.filter((e) => one(e.sounds.breath)?.how === 'held').length,
        heartbeat: one(inside[0]?.sounds.heartbeat) ?? null, breath: one(inside[0]?.sounds.breath) ?? null,
        clothOnTheWayIn: rec.some((e) => [].concat(e.sounds.cloth ?? []).some((c) => c.why === 'hide')), clothOnTheWayOut: rec.some((e) => [].concat(e.sounds.cloth ?? []).some((c) => c.why === 'out')),
        out: !!out, stepsAfter: after.length, afterWithHeartbeat: after.filter((e) => e.sounds.heartbeat).length, afterWithBreath: after.filter((e) => e.sounds.breath).length, creaturesAwake: (await P.last()).creatures.filter((c) => c.awake).length };
    }
    line('sound-hiding', 'in a hiding spot every step\'s list has `heartbeat` (hiding) and `breath` (held), `cloth` on the way in and out; out again with nothing awake, neither is in the list',
      !!inn && m.stepsInside > 0 && m.withHeartbeatHiding === m.stepsInside && m.withBreathHeld === m.stepsInside && m.clothOnTheWayIn && m.clothOnTheWayOut && m.out && (m.creaturesAwake > 0 || (m.afterWithHeartbeat === 0 && m.afterWithBreath === 0)), m);
  }
  const errors = [...errA, ...P.errors];
  line('errors', 'no page errors in the two nights of the flow', errors.length === 0, { errors: errors.slice(0, 5) });
  await P.close();
  return { lines: L.lines, run: { seed, look, places: { open: OPEN, run: RUN } } };
}
