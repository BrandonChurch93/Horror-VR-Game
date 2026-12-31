// npm run things                 Everything the night's list names, one by one, in the real 3D game in the test browser, on real keys
//                                and clicks: the 12 faults and their fixes, the tablet's 9 camera views, the 16 light switches,
//                                the 23 hiding spots (open and shut) and the 33 noise makers (thrown, set going or knocked).
//                                Pictures in out/work/things/; the record is out/things.json.
//                                Then the three pieces with a second shape (R293): the cleaning cart and the stacked chairs,
//                                standing and fallen, and the Listener's crate, shut and broken open.
//   --only faults,hides,makers,shapes   run some of the parts (faults also does the cameras and the switches, in the same night)
//   --seed 1                     the night the faults, cameras, switches and noise makers are tried in
//
// What a test may do that a player cannot, and nothing else: `put` stands the player in front of a thing (no walking there), and
// `set` changes rules numbers before the night starts, as the tuning panel does: the three wakes are put off (nothing hunts the
// tester), and for the faults part all twelve faults are asked for in the first seconds. These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';
import { WORDS } from '../src/game/input.js';

const a = args({ seed: 1, only: 'faults,hides,makers,shapes' });
const parts = String(a.only).split(','), seed = Number(a.seed);
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const camFov = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8')).cam_fov;
const dir = path.join(ROOT, 'out/work/things');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, T0 = Date.now();
const NO_WAKES = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6]];
// R293 (mails 219 and 220): the pieces of a room that have a second shape, by the names of the room's record and of data/props.json.
// Written here once more and not read from the game, so that the check holds the game to the ruling.
const PIECE = { N12: { room: 'corridor', shape: 'cart', second: 'cart_fallen@N12' }, N13: { room: 'corridor', shape: 'chairs', second: 'chairs_fallen@N13' } };
const CRATE = { room: 'storage', shape: 'crate_listener', second: 'crate_listener_shut@crate_listener' };

let pass = true; const checks = [], record = { seed, parts: {} };
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };

// two nights whose shut hiding spots are not the same ones, so that every spot is open in one of them (found in Node: which spots
// are shut is the first thing a seed decides)
async function hideSeeds() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  const open = (s) => Array.from(sim.openNight(cfg, null, s, {}).hideOpen);
  const first = open(seed);
  for (let s = seed + 1; s < seed + 5000; s++) { const o = open(s); if (o.every((v, i) => v || first[i])) return [seed, s]; }
  throw new Error('no second night found that opens the spots the first one shuts');
}

const site = await serve({ dist: !!a.dist }), browser = await launch();

// one night in the browser, with the helpers every part uses
async function night(sd, sets) {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: sd }, size);
  // every wait is in seconds of the game's own time (tools/lib/play.mjs), so a slow machine is given the same game, not less of it
  const P = await playing(page), { G } = P;
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  for (const [p, v] of sets) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  await G(() => { window.__heard = []; window.__game.onSounds((list) => { for (const e of list) if (!['music', 'creature', 'steps', 'fault', 'fixing'].includes(e.what)) window.__heard.push(e); }); });
  await P.click();
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
  const tap = (key) => P.tap(key);
  const state = () => G(() => window.__game.night());
  const prompt = () => G(() => window.__game.screen().prompt);
  const pictures = async (n = 3) => { const p = (await P.now()).pictures; return page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: WALL }).then(() => true, () => false); };
  const mark = () => G(() => window.__heard.length);
  // was a sound heard since `from`? what: its name; key, value: one field of it that must match
  const heard = (what, key, value, from = 0, seconds = 10) => until(([w, k, v, i]) => window.__heard.slice(i).some((e) => e.what === w && e[k] === v), [what, key, value, from], seconds);
  const shot = (name) => page.screenshot({ path: path.join(dir, name + '.jpg'), type: 'jpeg', quality: 88 });
  // stands the player where the words under the view match `want` for the thing at `at`; tries the thing's own point of the
  // walking grid, then places nearer to it. Returns the words, or null.
  async function stand(at, node, want, reach = 0) {
    const places = [];
    if (node) {
      places.push(node);
      const dx = node[0] - at[0], dz = node[1] - at[1], d = Math.hypot(dx, dz) || 1;
      for (const r of [1.0, 0.7]) if (d > r) places.push([at[0] + dx / d * r, at[1] + dz / d * r]);
    }
    for (const r of [0.7, 1.0, 0.45, 1.2, ...(reach > 1.3 ? [reach - 0.1, reach - 0.25] : [])]) for (let k = 0; k < 12; k++) places.push([at[0] + Math.cos(k * Math.PI / 6) * r, at[1] + Math.sin(k * Math.PI / 6) * r]);
    for (const p of places) {
      if (!(await G(([p, at]) => window.__game.put(p[0], p[1], at[0], at[1]), [p, at]))) continue;
      if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), want, 0.5)) return prompt();
    }
    return null;
  }
  // a click of the mouse; the first click in a browser may only take the mouse for looking, so `done` is checked and it clicks again
  async function click(done, arg) {
    for (let k = 0; k < 3; k++) { await P.click(); if (await until(done, arg, 3)) return true; }
    return false;
  }
  return { page, errors, P, G, until, tap, state, prompt, pictures, mark, heard, shot, stand, click, things: await G(() => window.__game.things()) };
}
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

try {
  // ---------------------------------------------------------------- the 12 faults, then the 9 cameras, then the 16 switches
  if (parts.includes('faults')) {
    const N = await night(seed, [...NO_WAKES, ['jobs.count', 12], ['jobs.first', 1], ['jobs.tail', rules.night - 13], ['jobs.jitter', 0]]);
    const { G, until, tap, state, things } = N;
    const all = await until(() => window.__game.night().faults.length === 12, null, 60);
    const s0 = await state();
    say('asked for twelve, all 12 faults break in one night', all, { broke: s0.faults.map((f) => f.code).join(' '), at: s0.clock });
    const e0 = s0.effects;
    say('with all twelve broken, every effect the rules name is on', e0.dark && e0.haze && e0.camerasOut && e0.pa && e0.mask && e0.strobe && e0.fireDoors && e0.water.length > 0,
      { dark: e0.dark, haze: e0.haze, camerasOut: e0.camerasOut, pa: e0.pa, mask: e0.mask, strobe: e0.strobe, fireDoors: e0.fireDoors, water: e0.water });
    // the breaker is out: a switch only clicks
    { const sw = things.switches[0], m = await N.mark(), words = await N.stand([sw.x, sw.z], sw.node, '^E: light switch \\(the breaker is out\\)');
      await tap('KeyE');
      const click = await N.heard('dead switch', 'why', 'breaker', m), dark = !(await state()).lit.includes(sw.room);
      say('with the breaker tripped a light switch only clicks', !!words && click && dark, { room: sw.room, words }); }
    // the cameras are out: the tablet has no picture (seen in the picture kept; the words on the tablet are drawn, not text)
    await tap('Tab'); await until(() => window.__game.night().player.tablet === true); await N.pictures(4); await N.shot('00 the tablet with the cameras out');
    await tap('Tab'); await until(() => window.__game.night().player.tablet === false);

    // ---- the hold (the lead's ruling of Dec 11, 8:46 PM MT), on the fault that takes longest. A thing has to be looked at to be
    // taken; once E holds a fault the fix goes on while E is held and the feet stand still, wherever the view points; a step ends it.
    { const f = things.faults.find((q) => q.code === 'J11'), secs = s0.faults.find((q) => q.code === f.code).secs, K = WORDS.keys.keep;
      const worked = async () => (await state()).faults.find((q) => q.code === f.code).worked;
      const words = await N.stand([f.x, f.z], f.node, '^E, held: ' + esc(f.fix)), me = (await state()).player, away = [2 * me.x - f.x, 2 * me.z - f.z];
      const turn = (to) => G(([p, a]) => window.__game.put(p[0], p[1], a[0], a[1]), [[me.x, me.z], to]);
      // looking away first: the key takes nothing
      await turn(away); await N.P.down('KeyE'); await N.P.pass(1); const none = await worked(), wordsAway = await N.prompt(); await N.P.up('KeyE');
      // looked at and held, then the view turns away: it goes on, and the words say what keeps it
      await turn([f.x, f.z]); const seen = await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(f.fix), 2);
      await N.P.down('KeyE'); const took = await until((c) => window.__game.night().faults.find((q) => q.code === c).worked >= 0.5, f.code, 4);
      await turn(away); const w1 = await worked(); await N.P.pass(1.5); const w2 = await worked(), kept = await N.prompt();
      // a step of the feet ends it, and with the view still away it is not taken again. (No picture is taken while the hold is kept:
      // a picture takes seconds of the night on a slow machine, and the fault was once fixed in them before the step came.)
      await N.P.down('KeyW'); await until(([x, z]) => { const p = window.__game.night().player; return Math.hypot(p.x - x, p.z - z) > 0.05; }, [me.x, me.z], 2); await N.P.up('KeyW');
      await N.P.pass(0.5); const w3 = await worked(); await N.P.pass(1.5); const w4 = await worked(), after = await N.prompt(); await N.P.up('KeyE');
      await N.pictures(2); await N.shot(`after the hold, ${f.code}, a step of the feet has ended it`);
      const row = { fault: f.code, seconds: secs, heldLookingAway: none, wordsLookingAway: wordsAway, wordsLookedAt: words, taken: took, workedWhenTheViewTurned: w1, aSecondAndAHalfLater: w2, wordsWhileKept: kept, afterAStep: w3, aSecondAndAHalfAfterThat: w4, wordsAfterAStep: after };
      say('a fault has to be looked at to be taken: E held with the view turned away fixes nothing', !!words && none === 0 && !/^(Hold|Keep) E/.test(wordsAway), { fault: f.code, worked: none, words: wordsAway });
      say('once E holds a fault the fix goes on with the view turned away, and the words say what keeps it', seen && took && w2 - w1 >= 1.0 && kept.startsWith(K + ': ' + f.fix), { fault: f.code, workedBefore: w1, after: w2, words: kept });
      say('a step of the feet ends the hold; the seconds worked are kept', w4 === w3 && w3 >= w2 && w3 < secs && !after.startsWith(K), { fault: f.code, worked: w3, later: w4, of: secs, words: after });
      record.parts.hold = row; console.log(JSON.stringify(row)); }
    // ---- R301: a fault the source's hand fixes itself (a headset: a lever lifted, a button pushed in) has the map's own fix words
    // and the seconds left for its prompt, and names no button; every other fault keeps the source's line for a hold. Tried with a
    // made-up source that stands still and says so of one fault (the keyboard has no such fault), and given back after.
    { const f = things.faults.find((q) => q.code === 'J11'), g = things.faults.find((q) => q.code !== 'J11' && s0.faults.some((x) => x.code === q.code));
      const before = await N.stand([f.x, f.z], f.node, '^E, held: ' + esc(f.fix));
      await G((c) => window.__game.source({ name: 'a test of a hand that fixes', byHand: (code) => code === c, read: () => ({ move: [0, 0], turn: [0, 0], pace: 'walk', flashlight: true, cam: -1 }) }), f.code);
      const byHand = await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^' + esc(f.fix) + ' \\(\\d+\\.\\d s\\)$', 2) ? await N.prompt() : null, shown = await N.prompt();
      const other = g ? await N.stand([g.x, g.z], g.node, '^E, held: ' + esc(g.fix)) : null;
      await G(() => window.__game.source(null));
      const after = await N.stand([f.x, f.z], f.node, '^E, held: ' + esc(f.fix));
      say('R301: a fault fixed by the hand itself has the map\'s own fix words and the seconds left, with no button name; another fault and the keyboard keep their line',
        !!before && !!byHand && !!other && !!after, { fault: f.code, before, byHand: byHand ?? shown, anotherFault: g?.code ?? null, itsWords: other, givenBack: after }); }

    const flagOf = { J1: 'dark', J3: 'haze', J6: 'strobe', J9: 'pa', J10: 'fireDoors', J11: 'camerasOut' }, rows = [];
    for (const f of things.faults) {
      const row = { code: f.code, what: f.what, room: f.room, words: null, fixed: false, sound: false, heldSeconds: null, rulesSeconds: null, effectOff: null };
      const before = await state();
      row.words = await N.stand([f.x, f.z], f.node, '^E, held: ' + esc(f.fix));
      if (row.words) {
        await N.pictures(2); await N.shot(`fault ${f.code} broken, ${f.what}`);
        const m = await N.mark(), t0 = (await state()).t, me = before.faults.find((q) => q.code === f.code);
        row.rulesSeconds = +(me.secs - me.worked).toFixed(2);                 // what is left of it: a broken hold keeps its seconds (the hold's check above leaves J11 part done)
        await N.P.down('KeyE');
        row.fixed = await until((c) => window.__game.night().faults.find((q) => q.code === c).fixedAt >= 0, f.code, me.secs + 5);
        await N.P.up('KeyE');
        const after = await state();
        row.heldSeconds = +(after.faults.find((q) => q.code === f.code).fixedAt - t0).toFixed(2);
        row.sound = await N.heard('fault fixed', 'job', f.code, m, 4);
        if (flagOf[f.code]) row.effectOff = before.effects[flagOf[f.code]] === true && after.effects[flagOf[f.code]] === false;
        if (f.code === 'J4' || f.code === 'J12') row.effectOff = after.effects.water.length < before.effects.water.length;
        if (f.code === 'J2' || f.code === 'J8') row.effectOff = before.effects.mask === true && after.effects.mask === ['J2', 'J8'].some((c) => c !== f.code && after.faults.find((q) => q.code === c).fixedAt < 0);
      }
      rows.push(row);
      console.log(JSON.stringify(row));
    }
    const good = rows.filter((r) => r.words && r.fixed && r.sound && r.effectOff !== false);
    say('each of the 12 faults: the words say how, holding E fixes it, its sound is sent, its effect ends', good.length === 12, { fixed: good.length, of: 12, notFixed: rows.filter((r) => !good.includes(r)).map((r) => r.code) });
    const slow = rows.filter((r) => r.fixed && !(r.heldSeconds >= r.rulesSeconds - 0.26 && r.heldSeconds <= r.rulesSeconds + 1.01));
    say('each fix takes the seconds the rules give it (held to the next quarter second, give or take one slow picture)', slow.length === 0, { held: Object.fromEntries(rows.map((r) => [r.code, `${r.heldSeconds} of ${r.rulesSeconds}`])) });
    const e1 = (await state()).effects;
    say('with all twelve fixed, no effect is left on', !e1.dark && !e1.haze && !e1.camerasOut && !e1.pa && !e1.mask && !e1.strobe && !e1.fireDoors && e1.water.length === 0, { at: (await state()).clock });
    record.parts.faults = rows;

    // ---- the tablet's nine cameras: each is chosen by its number key, each picture is lit and no two are the same
    await tap('Tab'); const up = await until(() => window.__game.night().player.tablet === true);
    const cams = [];
    for (let k = 1; k <= 9; k++) {
      await tap('Digit' + k);
      const chosen = await until((c) => window.__game.night().player.cam === c, k - 1, 3);
      await N.pictures(rules.stage.feed.pictures + 2);
      const clip = { x: size.width * 0.36, y: size.height * 0.36, width: size.width * 0.28, height: size.height * 0.24 };
      const b64 = (await N.page.screenshot({ type: 'png', clip })).toString('base64');
      await N.shot(`camera ${k}`);
      // the middle of the tablet's picture, as a 14 by 6 grid of brightness (0 to 255)
      const grid = await G(async (b64) => {
        const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
        const c = document.createElement('canvas'); c.width = 14; c.height = 6; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 14, 6);
        const d = g.getImageData(0, 0, 14, 6).data, out = []; for (let i = 0; i < d.length; i += 4) out.push(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]); return out;
      }, b64);
      cams.push({ camera: k, chosen, brightness: +(grid.reduce((x, y) => x + y, 0) / grid.length).toFixed(1), grid, across: await G(() => window.__game.screen().feed.across) });
    }
    await tap('Tab'); const down = await until(() => window.__game.night().player.tablet === false);
    let nearest = 1e9, pair = '';
    for (let i = 0; i < 9; i++) for (let j = i + 1; j < 9; j++) { const d = cams[i].grid.reduce((x, v, q) => x + Math.abs(v - cams[j].grid[q]), 0) / cams[i].grid.length; if (d < nearest) { nearest = d; pair = `${i + 1} and ${j + 1}`; } }
    say('keys 1 to 9 choose the nine cameras', up && down && cams.every((c) => c.chosen), { chosen: cams.filter((c) => c.chosen).length });
    say('every camera has a picture that can be read (brightness of the middle of the tablet, 0 to 255, over 12)', cams.every((c) => c.brightness > 12), { brightness: cams.map((c) => c.brightness) });
    // the lens: read back from the lens each picture was drawn through (its width across the picture), not judged in the picture
    say(`every camera's picture is drawn through a lens ${camFov} degrees across (data/map.json cam_fov)`, cams.every((c) => Math.abs(c.across - camFov) < 0.05), { across: cams.map((c) => c.across) });
    say('no two cameras show the same picture (the two most alike differ by over 2 of 255 on average)', nearest > 2, { mostAlike: pair, differBy: +nearest.toFixed(1) });
    record.parts.cameras = cams.map(({ grid, ...c }) => c);

    // ---- the 16 light switches. A room's breaker rests after its light goes out, so the corridor's second and third wait their turn.
    const done = [], rooms = new Set();
    const free = (room, seconds) => until((r) => { const n = window.__game.night(); return !n.lit.includes(r) && !n.resting.includes(r); }, room, seconds);
    const waiting = [];
    const trySwitch = async (sw) => {
      const m = await N.mark(), words = await N.stand([sw.x, sw.z], sw.node, '^E: room light on');
      if (words) await tap('KeyE');
      const lit = !!words && await until((r) => window.__game.night().lit.includes(r), sw.room, 3), sound = lit && await N.heard('light on', 'room', sw.room, m, 4);
      done.push({ i: sw.i, room: sw.room, words, lit, sound, at: (await state()).clock });
      console.log(JSON.stringify(done.at(-1)));
    };
    for (const sw of things.switches) { if (rooms.has(sw.room)) { waiting.push(sw); continue; } rooms.add(sw.room); await trySwitch(sw); }
    await N.shot('a room with its light on');
    for (const sw of waiting) { if (!(await free(sw.room, 120))) { done.push({ i: sw.i, room: sw.room, words: null, lit: false, sound: false, note: 'the room\'s breaker did not come back in 2 minutes' }); continue; } await trySwitch(sw); }
    say('each of the 16 light switches lights its room, and the sound is sent', done.length === 16 && done.every((d) => d.lit && d.sound), { lit: done.filter((d) => d.lit).length, of: 16, rooms: rooms.size, failed: done.filter((d) => !d.lit).map((d) => d.room) });
    // off by hand, and the breaker then rests
    { const sw = waiting.at(-1) ?? things.switches[0], m = await N.mark(), words = await N.stand([sw.x, sw.z], sw.node, '^E: room light off');
      if (words) await tap('KeyE');
      const off = !!words && await until((r) => !window.__game.night().lit.includes(r), sw.room, 3), sound = off && await N.heard('light off', 'room', sw.room, m, 4);
      const m2 = await N.mark(), rest = await N.stand([sw.x, sw.z], sw.node, '^E: light switch \\(the breaker is resting\\)');
      if (rest) await tap('KeyE');
      const click = !!rest && await N.heard('dead switch', 'why', 'resting', m2, 4);
      say('E at a lit room\'s switch puts the light out, and the switch then only clicks while the breaker rests', off && sound && click && !(await state()).lit.includes(sw.room), { room: sw.room, words, then: rest }); }
    record.parts.switches = done;
    const end = await state();
    say('the faults, cameras and switches night: no page errors, and it was still the night at the end', N.errors.length === 0 && !end.over, { errors: N.errors, at: end.clock });
    await N.page.close();
  }

  // ---------------------------------------------------------------- the 23 hiding spots, in two nights that shut different ones
  if (parts.includes('hides')) {
    const seeds = await hideSeeds(), spots = {}; let inside = null;
    for (const sd of seeds) {
      const N = await night(sd, NO_WAKES), { until, tap, state, things } = N;
      const s0 = await state();
      console.log(JSON.stringify({ night: sd, shut: s0.hides.shut.join(' ') }));
      let kept = 0;
      // the flashlight as the rules have it, and F until it is on (the game switches it off in every spot the player gets into)
      const flash = async () => (await state()).player.flashlight, isFlash = (on, secs = 2) => until((w) => window.__game.night().player.flashlight === w, on, secs);
      const flashOn = async () => { if (!(await flash())) { await tap('KeyF'); await isFlash(true); } return flash(); };
      // how far the view is from looking out of a spot at its look point (its way out, or the map's own point for the spot: R116), and how far from level, in degrees
      const view = (code) => N.G((c) => { const h = window.__game.things().hides.find((q) => q.code === c), v = window.__game.look(), l = h.look ?? [h.x, h.z], w = Math.atan2(-(l[0] - h.spot[0]), -(l[1] - h.spot[1])) - v.yaw;
        const deg = (a) => +(Math.abs(a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI) * 180 / Math.PI).toFixed(1); return { off: deg(w), pitch: deg(v.pitch) }; }, code);
      for (const h of things.hides) {
        const r = (spots[h.code] ??= { code: h.code, name: h.name, in: false, out: false, sounds: false, refused: null });
        if (s0.hides.open.includes(h.code)) {
          if (r.in && r.out) continue;                          // tried open in the first night already
          const m = await N.mark(), words = await N.stand([h.x, h.z], h.node, '^E: hide in here \\(' + esc(h.name));
          if (!words) { r.note = 'no words at the way in'; continue; }
          const before = await view(h.code), litBefore = await flashOn(), wordsOutside = await N.G(() => window.__game.screen().promptAt);
          await tap('KeyE');
          // still on while getting in (null: the check did not catch the 1.2 s)
          const onGettingIn = await until(() => { const p = window.__game.night().player; if (p.gettingIn !== true) return false; window.__litIn = p.flashlight; return true; }, null, 3) ? await N.G(() => window.__litIn) : null;
          r.in = await until((c) => window.__game.night().player.hidden === c, h.code, 15);
          // once in, the game has switched the flashlight off (stage.hide.lightOff); it was on before and while getting in
          r.light = { before: litBefore, gettingIn: onGettingIn, in: !(r.in && await isFlash(false)) };
          if (r.in && !inside) {                                // once: F switches it on again inside, and getting out leaves it as it is
            await tap('KeyF'); const on = await isFlash(true);
            inside = { spot: h.code, onInside: on, afterGettingOut: null };
          }
          // R63 (a), R116: in, the view looks from the spot to its look point (the way out, ex, ez, or the map's own `look`) and is level
          const after = await view(h.code); r.turn = { walkedInAt: before.off, off: after.off, pitch: after.pitch };
          const inSound = r.in && await N.heard('in hiding', 'spot', h.code, m, 4), getOut = (await N.prompt()) === 'E: get out';
          // R234: where the hand's words stand inside (top and bottom, hundredths of the view's height), and where they stood outside
          r.words = { outside: wordsOutside, inside: await N.G(() => window.__game.screen().promptAt) };
          // R245, R251: in, the eye stands at the spot's own height (the game's hides carry it; the map's `eye` where it gives one)
          const eyeIn = r.in && await until((e) => Math.abs(window.__game.night().player.eye - e) <= 0.01, h.eye, 4);
          r.eye = { spot: h.eye, roof: h.roof ?? null, in: (await state()).player.eye, reached: eyeIn, out: null };
          if (r.in && kept++ < 2) { await N.pictures(4); await N.shot(`hidden in ${h.code}, ${h.name}`); }
          await tap('KeyE');
          r.out = r.in && await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut && !p.gettingIn; }, null, 15);
          r.sounds = inSound && getOut && await N.G((i) => window.__heard.slice(i).some((e) => e.what === 'out of hiding'), m);
          if (r.out) { await until((e) => Math.abs(window.__game.night().player.eye - e) <= 0.01, rules.hand.eye, 4); r.eye.out = (await state()).player.eye; }
          if (inside && inside.spot === h.code && inside.afterGettingOut === null) inside.afterGettingOut = r.out && await flash();
          else if (r.out) r.light.out = await flash();          // off in, and still off out: getting out changes nothing
        } else {
          const words = await N.stand([h.x, h.z], h.node, '^' + esc(h.name) + ': ');
          if (!words) { r.refused = false; r.note = 'no words at a shut spot'; continue; }
          if (kept++ < 4) { await N.pictures(2); await N.shot(`shut tonight, ${h.code}, ${h.name}`); }
          await tap('KeyE');
          // the words must be this spot's own: the last spot's may still be on screen, and the key is only read at the next step of the body
          const told = await until((n) => window.__game.screen().said.startsWith(n + ': '), h.name, 4), p = (await state()).player;
          r.refused = told && p.hidden === null && !p.gettingIn; r.shutWords = words;
        }
        console.log(JSON.stringify({ night: sd, ...r }));
      }
      if (sd === seeds.at(-1)) {                                 // the switch (R66): off, the view is left as the player walked in
        const h = things.hides.find((q) => s0.hides.open.includes(q.code));
        const had = await N.G(() => window.__game.hideTurn(false));
        const hadL = await N.G(() => window.__game.hideLightOff(false)), litWas = await flashOn();
        const words = await N.stand([h.x, h.z], h.node, '^E: hide in here \\(' + esc(h.name)), was = await view(h.code);
        await tap('KeyE');
        const went = !!words && await until((c) => window.__game.night().player.hidden === c, h.code, 15), now = await view(h.code);
        const wentOff = went && await isFlash(false, 1.5);       // a second and a half in: with the row off it must still be on
        await tap('KeyE'); await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut && !p.gettingIn; }, null, 15);
        const back = await N.G(() => window.__game.hideTurn(true));
        const backL = await N.G(() => window.__game.hideLightOff(true));
        say('with the row "Flashlight off once hidden" off the flashlight stays on in a hiding spot', hadL === false && litWas === true && went && !wentOff && backL === true, { spot: h.code, onBefore: litWas, wentOffInside: wentOff });
        say('with the switch "Turn to the way out on hiding" off the view is left as the player walked in', had === false && went && Math.abs(now.off - was.off) < 1 && back === true, { spot: h.code, offBefore: was.off, offInside: now.off });
      }
      say(`hiding spots, night ${sd}: no page errors`, N.errors.length === 0, { errors: N.errors, at: (await state()).clock });
      await N.page.close();
    }
    const list = Object.values(spots), ok = list.filter((r) => r.in && r.out && r.sounds), shut = list.filter((r) => r.refused !== null);
    say('each of the 23 hiding spots: E gets in, the words say how to get out, E gets out, both sounds are sent', ok.length === 23, { worked: ok.length, of: 23, failed: list.filter((r) => !ok.includes(r)).map((r) => r.code) });
    const turned = list.filter((r) => r.turn && r.turn.off <= 1 && r.turn.pitch <= 1);
    say('on getting in the view is turned to the spot\'s look point (its own way out, or the map\'s own point for the spot) and levelled: within 1 degree in every spot (R63, R116)', turned.length === 23, { turned: turned.length, of: 23,
      walkedInFacing: list.filter((r) => r.turn).map((r) => `${r.code} ${r.turn.walkedInAt}`).join(', '), failed: list.filter((r) => !turned.includes(r)).map((r) => ({ code: r.code, ...r.turn })) });
    const dark = list.filter((r) => r.light && r.light.before === true && r.light.gettingIn !== false && r.light.in === false && r.light.out !== true);
    say('once in a hiding spot the game has switched the flashlight off; it is on until then, and getting out leaves it off: every spot', dark.length === 23, { off: dark.length, of: 23, seenOnWhileGettingIn: list.filter((r) => r.light?.gettingIn === true).length, failed: list.filter((r) => !dark.includes(r)).map((r) => ({ code: r.code, ...r.light })) });
    {
      // R234: inside a spot the hand's words stand on the lower black, under the opening and clear of it (the black starts at the band's
      // last number, config/rules.json stage.hide.band); outside a spot they stand where they always stood, the same place at every spot
      const band = rules.stage.hide.band, under = list.filter((r) => r.words?.inside && r.words.inside[0] >= band[3] && r.words.inside[1] <= 100);
      const out = list.filter((r) => r.words?.outside), same = out.filter((r) => Math.abs(r.words.outside[0] - out[0].words.outside[0]) <= 0.2 && r.words.outside[1] <= band[3]);
      say('inside a hiding spot the hand\'s words stand on the lower black, under the opening and clear of it; outside a spot they stand where they stood: every spot (R234)', under.length === 23 && same.length === 23,
        { under: under.length, of: 23, band, theBlackFrom: band[3], insideAt: [...new Set(list.filter((r) => r.words?.inside).map((r) => r.words.inside.join(' to ')))], outsideAt: [...new Set(out.map((r) => r.words.outside.join(' to ')))],
          failed: list.filter((r) => !under.includes(r) || !same.includes(r)).map((r) => ({ code: r.code, ...r.words })) });
    }
    {
      // R245, R251: the eye in a spot is the spot's own: data/map.json's `eye` where the spot has one, else the hand's eye standing and
      // the hand's crouch for any other posture (config/rules.json hand); out again, the hand's eye
      const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8')), want = (c) => { const m = map.hides.find((q) => q.code === c); return m.eye ?? (m.posture === 'stand' ? rules.hand.eye : rules.hand.crouch); };
      // R264: the spot's `roof` (what is over the eye, m over the floor) is the map's where it gives one and none elsewhere, and the eye is under it
      const roofOf = (c) => map.hides.find((q) => q.code === c).roof ?? null, roofOk = (r) => r.eye.roof === roofOf(r.code) && (r.eye.roof === null || r.eye.in < r.eye.roof);
      const at = list.filter((r) => r.eye && r.eye.spot === want(r.code) && r.eye.reached && Math.abs(r.eye.in - want(r.code)) <= 0.01 && Math.abs(r.eye.out - rules.hand.eye) <= 0.01 && roofOk(r));
      say('in a hiding spot the eye stands at the spot\'s own height, the map\'s where it gives one, under the spot\'s roof where the map gives one, and at the hand\'s again once out: every spot (R245, R251, R264)', at.length === 23,
        { at: at.length, of: 23, heights: [...new Set(list.filter((r) => r.eye).map((r) => r.eye.spot))].sort((p, q) => p - q), notTheHandsEye: list.filter((r) => r.eye && r.eye.spot !== rules.hand.eye).map((r) => `${r.code} ${r.eye.spot}`).join(', '),
          roofs: list.filter((r) => r.eye && r.eye.roof !== null).map((r) => `${r.code} ${r.eye.roof}`).join(', '),
          failed: list.filter((r) => !at.includes(r)).map((r) => ({ code: r.code, ...r.eye })) });
    }
    say('F switches the flashlight on again inside a hiding spot, and getting out leaves it on', !!inside && inside.onInside === true && inside.afterGettingOut === true, inside ?? {});
    say('a spot shut for the night says so in its own words and does not let the player in', shut.length > 0 && shut.every((r) => r.refused), { tried: shut.length, refused: shut.filter((r) => r.refused).length, nights: seeds });
    record.parts.hides = { nights: seeds, spots: list };
  }

  // ---------------------------------------------------------------- the 33 noise makers
  if (parts.includes('makers')) {
    const N = await night(seed, NO_WAKES), { G, until, tap, state, things } = N, rows = [];
    const knocked = (code) => G((c) => window.__heard.some((e) => e.what === 'knocked' && e.thing === c), code);
    // R232: a noise maker that stands on a piece that is a picture only stands as high as the map's line says (`on`), and its
    // pieces lie as high as the line says (`shards`, else where it stood); every other one stands on its furniture's top or the floor
    {
      const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
      const top = (x, z) => map.furn.reduce((h, f) => ((f.shape === 'rect' ? x >= f.x0 && x <= f.x1 && z >= f.y0 && z <= f.y1 : Math.hypot(x - f.cx, z - f.cy) <= f.r) ? Math.max(h, f.h) : h), 0);
      const rows232 = things.makers.map((m) => { const q = map.noise.find((n) => n.code === m.code), want = q.on ?? top(q.x, q.y); return { code: m.code, name: m.name, given: q.on !== undefined, stands: m.on, want, shards: m.shardsOn, wantShards: q.shards ?? want }; });
      const given = rows232.filter((r) => r.given), wrong = rows232.filter((r) => r.stands !== r.want || r.shards !== r.wantShards);
      say('each noise maker stands as high as the map says: its own line where it has one (R232), else its furniture or the floor', rows232.length === 33 && wrong.length === 0,
        { byItsOwnLine: given.map((r) => `${r.code} ${r.name}: stands at ${r.stands} m, its pieces lie at ${r.shards} m`), onTheFloor: rows232.filter((r) => r.stands === 0).length, wrong: wrong.map((r) => `${r.code} stands ${r.stands} wanted ${r.want}, pieces ${r.shards} wanted ${r.wantShards}`) });
    }
    const shortNames = { N3: 'bottles', N7: 'paint tins', N10: 'mugs', N12: 'spray bottles',
      N21: 'bottles', N26: 'glasses', N29: 'coin tray' };
    for (const m of things.makers.filter((q) => q.canThrow)) {
      const row = { code: m.code, name: m.name, kind: m.kind, how: 'thrown', ok: false };
      const load = shortNames[m.code];
      const offer = load ? '^Click: take ' + esc(load) + '$' : '^Click: pick up ' + esc(m.takes) + ' \\(' + esc(m.name) + '\\)$';
      const words = await N.stand([m.x, m.z], m.from, offer, m.take);
      if (words) {
        const mk = await N.mark();
        const held = await N.click((c) => window.__game.night().player.holding === c, m.code);
        // in the hand: a copy rides where 'held thing' is and the box draws nothing; a box is the box (src/game/things.js)
        if (held) {
          await N.P.pass(0.1);
          row.inTheHand = await G((c) => { const t = window.__game.things(), cp = (window.__play?.copies?.list?.() ?? []).find((q) => q.code === c), as = t.makers.find((q) => q.code === c).as;
            return { as, carries: t.hand?.carries ?? null, copyShown: !!cp?.shown, apart: cp && t.hand ? +Math.hypot(cp.at[0] - t.hand.at[0], cp.at[2] - t.hand.at[2]).toFixed(3) : null }; }, m.code);
        }
        const throwWords = await N.prompt();
        const let_go = held && await N.click(() => window.__game.night().player.holding === null, null);
        const release = m.code === 'N3' ? 'Click: throw to distract' : 'Click: throw ' + (load ?? `${m.takes} (${m.name})`);
        row.words = words; row.ok = let_go && !!m.takes && throwWords === release && await N.heard('landed', 'thing', m.code, mk, 10);
      } else row.note = 'no words to pick it up';
      rows.push(row); console.log(JSON.stringify(row));
    }
    for (const m of things.makers.filter((q) => q.kind === 'lure')) {
      const row = { code: m.code, name: m.name, kind: m.kind, how: 'set going', ok: false };
      const label = m.code === 'N27' ? 'ring ticket bell' : `set it going (${m.name})`;
      const mk = await N.mark(), words = await N.stand([m.x, m.z], m.from, '^E: ' + esc(label));
      if (words) { await tap('KeyE'); row.ok = await N.heard('lure starts', 'thing', m.code, mk, 6); } else row.note = 'no words to set it going';
      rows.push(row); console.log(JSON.stringify(row));
    }
    for (const m of things.makers.filter((q) => !q.canThrow && q.kind !== 'lure')) {
      const row = { code: m.code, name: m.name, kind: m.kind, how: 'knocked at a walk', ok: false };
      if (await knocked(m.code)) { row.ok = true; row.note = 'knocked on the way to another thing'; }
      else if (!m.from) row.note = 'no place to walk at it from';
      else {
        const mk = await N.mark();
        await G(([m]) => window.__game.put(m.from[0], m.from[1], m.x, m.z), [m]);
        await N.P.down('KeyW');
        row.ok = await N.heard('knocked', 'thing', m.code, mk, 12);
        await N.P.up('KeyW'); await N.P.pass(0.2);
      }
      rows.push(row); console.log(JSON.stringify(row));
    }
    await N.shot('after the noise makers');
    const by = (how) => rows.filter((r) => r.how === how);
    say('each of the 33 noise makers makes its noise: thrown, set going, or knocked at a walk', rows.length === 33 && rows.every((r) => r.ok),
      { thrown: `${by('thrown').filter((r) => r.ok).length} of ${by('thrown').length}`, setGoing: `${by('set going').filter((r) => r.ok).length} of ${by('set going').length}`,
        knocked: `${by('knocked at a walk').filter((r) => r.ok).length} of ${by('knocked at a walk').length}`, failed: rows.filter((r) => !r.ok).map((r) => r.code) });
    // R69: a thing that was knocked and did not shatter is drawn fallen where it stood; one that shattered is drawn broken; nothing knocked still stands
    {
      const now = await G(() => window.__game.things().makers.map((m) => ({ code: m.code, kind: m.kind, drawn: m.drawn })));
      const heard = await G(() => window.__heard.filter((e) => e.what === 'knocked').map((e) => e.thing));
      const want = (m) => (!heard.includes(m.code) || m.kind === 'auto' || m.kind === 'lure' ? null : m.kind === 'shatter' ? 'broken' : 'fallen');
      const hit = now.filter((m) => want(m)), wrong = hit.filter((m) => m.drawn !== want(m) && m.drawn !== 'where it landed');      // a thing that was thrown lies where it landed
      say('a knocked thing is drawn fallen where it stood, a shattered one broken (R69)', hit.length > 0 && wrong.length === 0,
        { knocked: hit.length, fallen: now.filter((m) => m.drawn === 'fallen').length, broken: now.filter((m) => m.drawn === 'broken').length, wrong: wrong.map((m) => `${m.code} ${m.kind} drawn ${m.drawn}`) });
    }
    // What stands for each of the 33 (src/game/things.js), and that it stands as the night has the thing: never a box beside a shape.
    {
      const now = await G(() => {
        const none = (m, k) => m[k * 16] === 0 && m[k * 16 + 5] === 0 && m[k * 16 + 10] === 0, mk = window.__game.boxes()[1][0];
        const cp = window.__play?.copies?.list?.() ?? [], pr = window.__play?.props?.list?.() ?? [], pc = window.__play?.shapes?.list?.() ?? [];
        return window.__game.things().makers.map((m) => ({ code: m.code, kind: m.kind, as: m.as, drawn: m.drawn, x: m.x, z: m.z, on: m.on, box: !none(mk, m.i), canThrow: m.canThrow, pieces: pc, lies: m.pieces,
          second: cp.filter((q) => q.code === m.code + '/broken').map((q) => ({ shown: q.shown, at: q.at }))[0] ?? null,
          copy: cp.filter((q) => q.code === m.code).map((q) => ({ shown: q.shown, at: q.at, turn: q.turn, home: q.home }))[0] ?? null, bodies: pr.filter((q) => q.code === m.code).map((q) => ({ name: q.name, shown: q.shown, night: q.night, at: q.at })) }));
      });
      const count = (as) => now.filter((m) => m.as === as).map((m) => m.code), near = (a, b) => Math.abs(a - b) < 1e-6, wrong = [];
      // R324: a thing that has a broken shape (a copy under `<code>/broken`) shows it once it is broken, where its pieces lie, and
      // then has no flat patch; until it is broken the shape is left out
      {
        const has = now.filter((m) => m.second && m.as !== 'carrier'), bad = [];
        for (const m of has) {
          const br = m.drawn === 'broken';
          if (m.second.shown !== br) bad.push(`${m.code}: drawn ${m.drawn}, its broken shape ${m.second.shown ? 'shown' : 'left out'}`);
          if (br && !(m.lies?.as === 'shape' && near(m.second.at[0], m.lies.at[0]) && near(m.second.at[1], m.lies.at[1]) && near(m.second.at[2], m.lies.at[2]))) bad.push(`${m.code}: broken, its pieces ${JSON.stringify(m.lies)}, its broken shape at ${JSON.stringify(m.second.at)}`);
          if (!br && m.lies) bad.push(`${m.code}: not broken, and pieces ${JSON.stringify(m.lies)}`);
        }
        const brokeNow = has.filter((m) => m.drawn === 'broken');
        say('R324: a thing with a broken shape shows it where its pieces lie once it is broken, in place of the flat patch, and not before', has.length > 0 && brokeNow.length > 0 && bad.length === 0,
          { withABrokenShape: has.map((m) => m.code), broken: brokeNow.map((m) => `${m.code} at (${m.lies.at.map((v) => +v.toFixed(2)).join(', ')})`), brokenWithoutAShape: now.filter((m) => m.drawn === 'broken' && !m.second).map((m) => `${m.code}: ${m.lies?.as}`), wrong: bad });
      }
      for (const m of now) {
        if (m.code === 'N21') {
          if (m.as !== 'carrier' || m.box || m.copy?.shown || m.second?.shown) wrong.push('N21: carrier missing or generic jar, fragments or box still visible');
          if (m.drawn !== 'broken' || m.lies?.as !== 'glass') wrong.push('N21: no shattered glass after the throw');
        }
        if (m.as === 'copy') {
          if (m.box) wrong.push(`${m.code}: a box beside its copy`);
          if (m.copy.shown !== (m.drawn !== 'broken')) wrong.push(`${m.code}: drawn ${m.drawn}, its copy ${m.copy.shown ? 'shown' : 'left out'}`);
          if ((m.drawn === 'fallen') !== near(m.copy.turn[2], Math.PI / 2)) wrong.push(`${m.code}: drawn ${m.drawn}, its copy tipped ${m.copy.turn[2]}`);
          if (m.drawn !== 'broken' && !(near(m.copy.at[0], m.x) && near(m.copy.at[2], m.z))) wrong.push(`${m.code}: the night has it at (${m.x}, ${m.z}), its copy stands at (${m.copy.at[0]}, ${m.copy.at[2]})`);
        } else {
          if (m.copy?.shown) wrong.push(`${m.code}: drawn as ${m.as} and its copy is shown`);
          if (m.as === 'body') {
            // every body of it is shown, but for a thing that breaks once it is broken: then the body that stands highest is left out
            if (m.box) wrong.push(`${m.code}: a box beside its body`);
            const out = m.bodies.filter((b) => !b.shown).map((b) => b.name), top = [...m.bodies].sort((p, q) => q.at[1] - p.at[1])[0];
            const want = m.kind === 'shatter' && m.drawn === 'broken' ? [top.name] : [];
            if (out.join() !== want.join()) wrong.push(`${m.code}: drawn ${m.drawn}, left out ${out.join(', ') || 'no body'}, the night leaves out ${want.join(', ') || 'no body'}`);
          }
          if (m.as === 'room' && m.box) wrong.push(`${m.code}: a box where the room has the thing`);
          if (m.as === 'shape') {
            // R293: the room's piece or its second shape, never both and never neither; no box for a thing the hand cannot take
            const w = PIECE[m.code], piece = w && m.pieces.find((q) => q.room === w.room && q.shape === w.shape), second = w && m.bodies.find((b) => b.name === w.second);
            if (!piece) wrong.push(`${m.code}: drawn as the room's piece and the room lists none`);
            else if (second ? piece.shown === second.shown : !piece.shown) wrong.push(`${m.code}: the room's piece ${piece.shown ? 'shown' : 'left out'}, its second shape ${second ? (second.shown ? 'shown' : 'left out') : 'not on this page'}`);
            if (m.drawn === 'fallen' && !(second?.shown)) wrong.push(`${m.code}: drawn fallen and its fallen shape is not shown`);
            if (m.drawn === 'standing' && second?.shown) wrong.push(`${m.code}: drawn standing and its fallen shape is shown`);
            if (m.box !== (m.canThrow && m.drawn !== 'broken' && m.drawn !== 'in the hand')) wrong.push(`${m.code}: drawn ${m.drawn}, ${m.canThrow ? 'the hand takes from it' : 'the hand cannot take it'}, its box ${m.box ? 'there' : 'left out'}`);
          }
          if (m.as === 'box' && m.bodies.some((b) => b.night && b.shown)) wrong.push(`${m.code}: a box and a body of the night's`);
          if (m.as === 'box' && m.box !== (m.drawn !== 'broken')) wrong.push(`${m.code}: drawn ${m.drawn}, its box ${m.box ? 'there' : 'left out'}`);
        }
      }
      const off = now.filter((m) => m.as === 'copy' && !(near(m.copy.home.x, m.x) && near(m.copy.home.z, m.z) && near(m.copy.home.y, m.on)) && m.drawn !== 'where it landed' && m.drawn !== 'broken').map((m) => `${m.code}: the record has (${m.copy.home.x}, ${m.copy.home.y}, ${m.copy.home.z}), the night (${m.x}, ${m.on}, ${m.z})`);
      const carried = rows.filter((r) => r.how === 'thrown' && r.inTheHand);
      const badHand = carried.filter(({ code, inTheHand: h }) =>
        (h.as === 'copy' || h.as === 'carrier') !== (h.carries === code) ||
        (h.as === 'copy' ? !h.copyShown || !(h.apart < 0.01) : h.copyShown));
      say('what stands for each noise maker stands as the night has it: a copy, a body, a piece of its room, the room\'s own shape or a box, and never two of them', wrong.length === 0 && badHand.length === 0 && carried.length === rows.filter((r) => r.how === 'thrown').length,
        { copies: count('copy').length, bodies: count('body'), pieces: count('shape'), rooms: count('room'), boxes: count('box'), wrong, inTheHand: carried.map((r) => `${r.code} ${r.inTheHand.as}${r.inTheHand.as === 'copy' ? ' ' + r.inTheHand.apart + ' m from the hand\'s place' : ''}`), wrongInTheHand: badHand.map((r) => r.code), homeOfTheRecordIsNotTheNights: off });
    }
    // sneaking past does not knock: the first thing on the floor that has not been touched, at a sneak (Ctrl)
    const end = await state();
    say('the noise makers night: no page errors', N.errors.length === 0, { errors: N.errors, at: end.clock, knocks: end.result?.bumps ?? null });
    record.parts.makers = rows;
    await N.page.close();
  }
  // ---------------------------------------------------------------- the three pieces with a second shape (R293)
  if (parts.includes('shapes')) {
    const rows = [];
    // what the page draws of the three now: each piece and each second shape shown or left out, the two boxes, the crate as the night has it
    const seen = (G) => G(([PIECE, CRATE]) => {
      const pc = window.__play?.shapes?.list?.() ?? [], pr = window.__play?.props?.list?.() ?? [], t = window.__game.things(), mk = window.__game.boxes()[1][0];
      const piece = (w) => pc.find((q) => q.room === w.room && q.shape === w.shape)?.shown ?? null, second = (w) => pr.find((q) => q.name === w.second)?.shown ?? null;
      const out = { crate: { piece: piece(CRATE), second: second(CRATE), shut: t.crate.shut } };
      for (const [code, w] of Object.entries(PIECE)) {
        const m = t.makers.find((q) => q.code === code), k = m.i * 16, box = !(mk[k] === 0 && mk[k + 5] === 0 && mk[k + 10] === 0);
        out[code] = { as: m.as, drawn: m.drawn, piece: piece(w), second: second(w), box, boxAt: box ? [mk[k + 12], mk[k + 13], mk[k + 14]].map((v) => +v.toFixed(3)) : null };
      }
      return out;
    }, [PIECE, CRATE]);
    const there = (q) => q.piece !== null && q.second !== null;
    // a picture of a piece: the player stood at the first of some places about it that can be stood at, looking down at it
    const look = async (N, name, x, z, up) => {
      for (const r of [2.4, 2.0, 2.8, 1.6]) for (let k = 0; k < 12; k++) {
        const at = [x + Math.cos(k * Math.PI / 6 + 0.5) * r, z + Math.sin(k * Math.PI / 6 + 0.5) * r];
        if (!(await N.G(([at, x, z, up]) => window.__game.put(at[0], at[1], x, z, up), [at, x, z, up]))) continue;
        await N.pictures(4); await N.shot(name); return at.map((v) => +v.toFixed(2));
      }
      return null;
    };
    {
      const N = await night(seed, NO_WAKES), { G, until, state, things } = N;
      const cart = things.makers.find((m) => m.code === 'N12'), chairs = things.makers.find((m) => m.code === 'N13'), tall = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/props.json'), 'utf8')).cart_fallen.box[1][1];
      const two = async () => { await N.pictures(3); return seen(G); };
      await look(N, 'cart standing', cart.x, cart.z, 0.6); await look(N, 'chairs standing', chairs.x, chairs.z, 0.6);
      const s0 = await two();
      say('R293: the page holds the three pieces and their second shapes', there(s0.crate) && there(s0.N12) && there(s0.N13), { crate: s0.crate, N12: s0.N12, N13: s0.N13 });
      say('R293: at the start of a night the cart and the chairs stand as the room\'s pieces, their fallen shapes left out; the chairs have no box, the bottles\' box is on the cart',
        s0.N12.as === 'shape' && s0.N13.as === 'shape' && s0.N12.piece === true && s0.N12.second === false && s0.N13.piece === true && s0.N13.second === false && s0.N13.box === false && s0.N12.box === true && s0.N12.drawn === 'standing' && s0.N13.drawn === 'standing' && Math.abs(s0.N12.boxAt[1] - cart.on) < 0.5,
        { N12: s0.N12, N13: s0.N13, cartStandsAt: cart.on });
      say('R293: at the start of a night the Listener\'s crate is shut: the room\'s broken crate left out, the shut one shown', s0.crate.shut === true && s0.crate.piece === false && s0.crate.second === true, s0.crate);
      const crateAt = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/props.json'), 'utf8')).crate_listener_shut.place[0];
      const from0 = await look(N, 'crate shut', crateAt.x, crateAt.z, 0.4);
      // the Listener stood by a test (R111): the crate stays shut
      const L = (await state()).creatures?.find((c) => c.id === 'listener');
      const stood = await G(() => window.__game.stand('listener', 22.0, 3.4, 22.6, 2.6)); await N.P.pass(1);
      const s1 = await two();
      say('R293: with the Listener stood by a test the crate stays shut', stood === true && s1.crate.shut === true && s1.crate.piece === false && s1.crate.second === true, { stood, crate: s1.crate, listener: L ?? null });
      await G(() => window.__game.stand('listener'));
      // the cart knocked at a walk, before anything is taken from it
      const knock = async (m) => { const mk = await N.mark(); await G(([m]) => window.__game.put(m.from[0], m.from[1], m.x, m.z), [m]); await N.P.down('KeyW'); const ok = await N.heard('knocked', 'thing', m.code, mk, 12); await N.P.up('KeyW'); await N.P.pass(0.2); return ok; };
      const k12 = cart.from ? await knock(cart) : false, s2 = await two();
      await look(N, 'cart fallen', cart.x, cart.z, 0.4);
      say('R293: the cart knocked: from that step the room\'s cart is left out and its fallen shape shown; the bottles\' box lies on the fallen cart',
        k12 && s2.N12.piece === false && s2.N12.second === true && s2.N12.drawn === 'fallen' && s2.N12.box === true && Math.abs(s2.N12.boxAt[0] - cart.x) < 1e-3 && Math.abs(s2.N12.boxAt[2] - cart.z) < 1e-3 && s2.N12.boxAt[1] > tall && s2.N12.boxAt[1] < tall + 0.3 && s2.N13.piece === true,
        { knocked: k12, N12: s2.N12, fallenCartIsTall: tall });
      // the bottles taken from the fallen cart: the cart stays fallen
      const words = await N.stand([cart.x, cart.z], cart.from, '^Click: pick up ' + esc(cart.takes), cart.take);
      const took = words ? await N.click((c) => window.__game.night().player.holding === c, cart.code) : false, s3 = await two();
      say('R293: the bottles taken from the fallen cart: the cart stays fallen, and no box is left on it', took && s3.N12.piece === false && s3.N12.second === true && s3.N12.box === false && s3.N12.drawn === 'in the hand', { words, took, N12: s3.N12 });
      const k13 = chairs.from ? await knock(chairs) : false, s4 = await two();
      await look(N, 'chairs fallen', chairs.x, chairs.z, 0.4);
      say('R293: the chairs knocked: the room\'s chairs are left out and their fallen shape shown, with no box', k13 && s4.N13.piece === false && s4.N13.second === true && s4.N13.drawn === 'fallen' && s4.N13.box === false && s4.N12.second === true, { knocked: k13, N13: s4.N13 });
      say('R293: the crate is shut to the end of a night in which the Listener does not wake', s4.crate.shut === true && s4.crate.piece === false && s4.crate.second === true, s4.crate);
      say('the pieces night: no page errors', N.errors.length === 0, { errors: N.errors, at: (await state()).clock });
      rows.push({ night: 'no creature wakes', start: s0, listenerStood: s1, cartKnocked: s2, bottlesTaken: s3, chairsKnocked: s4 });
      await N.page.close();
    }
    {
      // a night in which the Listener wakes: all three wakes at 3 s, so the Listener's is at 3 s whatever the order
      const N = await night(seed, [['wakes.0', 3], ['wakes.1', 3], ['wakes.2', 3]]), { G, until } = N;
      const awake = () => G(() => window.__game.night().creatures.find((c) => c.id === 'listener').awake);
      const a0 = await awake(), s0 = await seen(G);
      const woke = await until(() => window.__game.night().creatures.find((c) => c.id === 'listener').awake, null, 10); await N.pictures(3);
      const s1 = await seen(G);
      const crateAt = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/props.json'), 'utf8')).crate_listener_shut.place[0];
      await look(N, 'crate broken open', crateAt.x, crateAt.z, 0.4);
      say('R293: the crate is shut until the Listener wakes, and broken open from that step: the shut crate left out, the room\'s broken one shown',
        a0 === false && s0.crate.shut === true && s0.crate.piece === false && s0.crate.second === true && woke && s1.crate.shut === false && s1.crate.piece === true && s1.crate.second === false,
        { awakeAtTheStart: a0, before: s0.crate, woke, after: s1.crate });
      say('the Listener\'s night: no page errors', N.errors.length === 0, { errors: N.errors });
      rows.push({ night: 'the Listener wakes at 3 s', before: s0.crate, after: s1.crate });
      await N.page.close();
    }
    record.parts.shapes = rows;
  }
} catch (e) { say('the check ran to its end', false, { error: String(e.message ?? e) }); }
finally { await browser.close(); await site.close(); }
record.pass = pass; record.checks = checks; record.minutes = +((Date.now() - T0) / 60000).toFixed(1);
if (parts.length === 4) fs.writeFileSync(path.join(ROOT, 'out/things.json'), JSON.stringify(record, null, 1));
console.log(`${checks.filter((c) => c.ok).length} of ${checks.length} checks   ${record.minutes} min   pictures in out/work/things/`);
console.log(pass ? 'THINGS PASS' : 'THINGS FAIL');
process.exit(pass ? 0 : 1);
