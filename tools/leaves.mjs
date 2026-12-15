// node tools/leaves.mjs          The leaves of the eight fire doors of the Service corridor, in the real 3D game in the test browser,
//                                on real keys: they stand open as config/rules.json has them (stage.leaf), shut when the fire panel
//                                fault (J10) starts, swing away from the player who walks through (with the bang the rules have) and
//                                shut again behind, swing for a creature with no sound, swing for a hand held out to them as for
//                                a walker (R305), and open again once J10 is fixed.
//                                Pictures in out/work/leaves/; the record is out/leaves.json.
//   --seed N                     the night (else the first one, found in Node, whose only fault is J10 for a player at the east end
//                                of the corridor: the rules break no fault within jobs.minWalk of the player)
//   --door D5                    the door walked through (one of D1 to D5: the walk starts in the corridor)
//   --look                       pictures only, no check: every door from both sides with its leaves standing as the table has
//                                them, shut, pushed 90 degrees to the north and to the south (the flashlight on, no fault on: the
//                                angles are set as a test sets a number), to out/work/leaves/look/, to be looked at by eye
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place, `set` changes rules numbers before
// the night starts (one fault, early; the three wakes put off), and `stand` stands a creature's stand-in at a place (it is drawn
// there and walks nowhere: the rules are not told). These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';

const a = args({ door: 'D5' });
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8'));
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const LF = rules.stage.leaf, door = map.doors.find((d) => d.code === a.door);
if (!door || door.a !== 'corridor') throw new Error('--door is one of D1 to D5');
const dir = path.join(ROOT, 'out/work/leaves');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, T0 = Date.now();
const FIRST = 6, HERE = [door.x, door.y + 2.2];          // the fault breaks at 6 s; the player waits in the corridor, 2.2 m south of the wall's line
const SETS = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.count', 1], ['jobs.first', FIRST], ['jobs.tail', rules.night - FIRST - 1], ['jobs.jitter', 0]];

let pass = true; const checks = [], record = { door: door.code, leaf: Object.fromEntries(Object.entries(LF).filter(([k]) => k !== '_note')), parts: {} };
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };

// the first night whose one fault is J10 for a player who stands at HERE (found in Node: which fault breaks is the seed's)
async function fireSeed() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  cfg.wakes = [1e6, 1e6, 1e6]; Object.assign(cfg.jobs, { count: 1, first: FIRST, tail: rules.night - FIRST - 1, jitter: 0 });
  for (let s = 1; s < 5000; s++) {
    const n = sim.openNight(cfg, null, s, { tell: true });
    for (let i = 0; i < (FIRST + 1) * 4; i++) n.tick({ x: HERE[0], y: HERE[1] });
    if (n.jobs[0]?.code === 'J10') return s;
  }
  throw new Error('no night found whose first fault is J10');
}
const seed = a.seed !== undefined ? Number(a.seed) : a.look ? 1 : await fireSeed();
record.seed = seed;

const site = await serve({ dist: !!a.dist }), browser = await launch();
try {
  if (a.look) {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: 1 }, size);
    const P = await playing(page), { G } = P;
    for (const [p, v] of SETS.slice(0, 3)) await G(([p, v]) => window.__game.set(p, v), [p, v]);
    await P.click();
    if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error('the night did not start');
    fs.mkdirSync(path.join(dir, 'look'), { recursive: true });
    const hung = await G(() => window.__game.things().leaves), seen = [];
    for (const d of hung.filter((d) => a.look === true || String(a.look).split(',').includes(d.code))) for (const [how, v] of [['standing', LF.stands[d.code]], ['shut', [0, 0]], ['pushed north', [-LF.pushed, -LF.pushed]], ['pushed south', [LF.pushed, LF.pushed]]]) {
      for (const n of [0, 1]) await G(([q, v]) => window.__game.set(q, v), [`stage.leaf.stands.${d.code}.${n}`, v[n]]);
      await P.pass(LF.shut * 2 + 0.6);
      for (const [side, s] of [['from the south', 1], ['from the north', -1]]) {
        let at = null;
        for (const [dx, far] of [[-0.55, 2.2], [0, 2.2], [-0.55, 1.6], [0, 1.6], [0.55, 2.2], [0, 1.2]]) if (await G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [d.x + dx, d.z + s * far, d.x + 0.25, d.z])) { at = [d.x + dx, +(d.z + s * far).toFixed(2)]; break; }
        if (!at) { seen.push({ door: d.code, how, side, picture: null }); continue; }
        if (!(await G(() => window.__game.night().player.flashlight))) await P.tap('KeyF');
        await P.pass(0.4);
        const file = `${d.code} ${how} ${side}.jpg`; await page.screenshot({ path: path.join(dir, 'look', file), type: 'jpeg', quality: 90 });
        seen.push({ door: d.code, how, side, eye: at, degrees: (await G((c) => window.__game.things().leaves.find((q) => q.code === c), d.code)).degrees, picture: file });
      }
      for (const n of [0, 1]) await G(([q, v]) => window.__game.set(q, v), [`stage.leaf.stands.${d.code}.${n}`, LF.stands[d.code][n]]);
    }
    fs.writeFileSync(path.join(dir, 'look', 'pictures.json'), JSON.stringify(seen, null, 1));
    console.log(`LEAVES LOOK: ${seen.filter((q) => q.picture).length} of ${seen.length} pictures in out/work/leaves/look/, ${errors.length} page errors, ${((Date.now() - T0) / 60000).toFixed(1)} min.`);
    await browser.close(); await site.close(); process.exit(0);
  }
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed }, size);
  const P = await playing(page), { G } = P;
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  for (const [p, v] of SETS) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  await G(() => { window.__heard = []; window.__game.onSounds((list) => { for (const e of list) if (!['music', 'creature', 'steps', 'fault', 'fixing', 'heartbeat', 'breath'].includes(e.what)) window.__heard.push(e); }); });
  const title = await G(() => window.__game.things().leaves);
  await P.click();
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
  const leaves = () => G(() => window.__game.things().leaves);
  const one = async (code = door.code) => (await leaves()).find((d) => d.code === code);
  const state = () => G(() => window.__game.night());
  const shot = (name) => page.screenshot({ path: path.join(dir, name + '.jpg'), type: 'jpeg', quality: 88 });
  const pictures = async (n = 2) => { const p = (await P.now()).pictures; return page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: WALL }).then(() => true, () => false); };
  const put = (x, z, fx, fz) => G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [x, z, fx, fz]);
  const all = (list, f) => list.length === 8 && list.every(f);
  const stands = (d) => d.shown && d.degrees[0] === LF.stands[d.code][0] && d.degrees[1] === LF.stands[d.code][1];
  const shut = (d) => d.shown && d.degrees[0] === 0 && d.degrees[1] === 0 && d.push === 0;
  // watches the leaves of one door from now on, every picture, in the page: the least and the most angle of each, and every side
  // they were pushed to (-1: north, away from a walker who came from the south; 1: south)
  const watch = (code) => G((code) => {
    const w = window.__watch = { code, lo: [Infinity, Infinity], hi: [-Infinity, -Infinity], push: [], pictures: 0, on: true };
    const tick = () => { if (!w.on) return; const d = window.__game.things().leaves.find((q) => q.code === code); for (const n of [0, 1]) { w.lo[n] = Math.min(w.lo[n], d.degrees[n]); w.hi[n] = Math.max(w.hi[n], d.degrees[n]); } if (!w.push.includes(d.push)) w.push.push(d.push); w.pictures++; requestAnimationFrame(tick); };
    tick(); return true;
  }, code);
  const watched = () => G(() => { const w = window.__watch; w.on = false; return { lo: w.lo, hi: w.hi, push: w.push, pictures: w.pictures }; });

  // ---- 1. before the fault: every leaf stands open as the table has it
  await put(HERE[0], HERE[1], door.x, door.y); await pictures(3);
  const l0 = await leaves();
  say('at the title the leaves stand open as config/rules.json has them', all(title, stands), { title: title.map((d) => d.code + ' ' + d.degrees.join('/')).join(', ') });
  { const g = (await G(() => window.__game.things())).glass;
    say('the glass of the leaves shows as much as config/rules.json says (stage.leaf.glass), set on the leaves\' own material object, which nothing else wears', g.found && Math.abs(g.shows - (LF.glass ?? g.built)) < 1e-6 && g.wornBy.length === 1, { shows: g.shows, asBuilt: g.built, rules: LF.glass ?? null, wornBy: g.wornBy }); }
  say('with no fire panel fault all eight pairs are shown and stand open as config/rules.json has them (D2 west at 170, both of D12 at 90, the rest flat)', all(l0, stands) && (await state()).effects.fireDoors === false,
    { leaves: l0.map((d) => d.code + ' ' + d.degrees.join('/')).join(', '), planes: l0.map((d) => d.code + ' ' + d.z).join(', ') });
  await shot(`1 ${door.code} from the corridor, standing open`);
  record.parts.open = l0;

  // ---- 1b. can the walker's eye cross the plane of a leaf that stands square to the wall? (No rule has a leaf: it stops no body.)
  // From data/free.u8, the floor the walker's middle can stand on (cells of nav.res): along the leaf, from the plane the shut leaves
  // lie in to the leaf's end, is there floor on both sides of it? The leaf's width is the builder's figure (STATED, play-47): 0.675 m.
  {
    const nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8')), free = fs.readFileSync(path.join(ROOT, 'data/free.u8')), WIDE = 0.675;
    const isFree = (x, z) => { const i = Math.floor(x / nav.res), j = Math.floor(z / nav.res); return i >= 0 && j >= 0 && i < nav.NX && j < nav.NY && free[j * nav.NX + i] === 1; };
    const rows = [];
    for (const d of l0) for (const n of [0, 1]) {
      if (LF.stands[d.code][n] !== 90) continue;
      const hx = d.hinges[n], out = n === 0 ? -1 : 1;                       // out: away from the opening
      let cross = 0, cells = 0, beyond = 0;
      for (let z = Math.floor(d.z / nav.res) * nav.res + nav.res / 2; z < d.z + WIDE; z += nav.res) {
        if (z < d.z) continue; cells++;
        // the cell the plane runs through and the next one out: a middle that can stand in both has been on both sides of the plane
        const inner = isFree(hx - out * nav.res * 0.6, z), outer = isFree(hx + out * nav.res * 0.6, z);
        if (inner && outer) { cross++; let w = 0; while (isFree(hx + out * (w + nav.res), z)) w += nav.res; beyond = Math.max(beyond, w); }
      }
      rows.push({ door: d.code, leaf: n === 0 ? 'west' : 'east', planeX: hx, fromZ: d.z, toZ: +(d.z + WIDE).toFixed(3), cellsAlongTheLeaf: cells, cellsWithFloorOnBothSides: cross, floorBeyondThePlaneMetres: +beyond.toFixed(2) });
    }
    record.parts.planes = rows;
    say('for each leaf that stands square to the wall it is written down whether the walker can cross its plane (a measure: the rules have no leaf)', rows.length > 0, { leaves: rows.map((r) => `${r.door} ${r.leaf}: floor on both sides in ${r.cellsWithFloorOnBothSides} of ${r.cellsAlongTheLeaf} cells, ${r.floorBeyondThePlaneMetres} m beyond`).join('; ') });
  }

  // ---- 2. J10 starts: they shut
  const broke = await until(() => window.__game.night().effects.fireDoors === true, null, FIRST + 4);
  const s1 = await state();
  say('the one fault of this night is the fire panel (J10), and the fire doors are shut in the rules', broke && s1.faults.length === 1 && s1.faults[0].code === 'J10', { faults: s1.faults.map((f) => f.code).join(' '), at: s1.clock, seed });
  const t1 = await P.now();
  const closed = await until(() => window.__game.things().leaves.every((d) => d.degrees[0] === 0 && d.degrees[1] === 0), null, 4), t2 = await P.now();
  const l1 = await leaves();
  say('when J10 starts every leaf shuts', closed && all(l1, shut), { secondsAfterTheFlagWasSeen: +((t2.steps - t1.steps) / 60).toFixed(2), longestSwingSeconds: +(LF.shut * 2).toFixed(2), leaves: l1.map((d) => d.code + ' ' + d.degrees.join('/')).join(', ') });
  await pictures(2); await shot(`2 ${door.code} from the corridor, shut`);

  // ---- 3. the player pushes through from the corridor: the leaves swing away (north), the rules' bang is heard, they shut behind
  const walk = async (from, to, name) => {
    await put(from[0], from[1], to[0], to[1]); await pictures(3);
    const before = await one(), m = await G(() => window.__heard.length), dirn = Math.sign(to[1] - from[1]);
    await watch(door.code);
    await P.down('KeyW');
    const inDoor = await until(([z, s]) => (window.__game.night().player.z - z) * s > -0.1, [before.z, dirn], 6);
    const mid = await one(); await shot(`${name}, in the doorway`);
    const through = await until(([z, s, far]) => (window.__game.night().player.z - z) * s > far, [before.z, dirn, LF.near + 0.4], 6);
    await P.up('KeyW');
    const me = (await state()).player;
    const shutAgain = await until((c) => { const d = window.__game.things().leaves.find((q) => q.code === c); return d.degrees[0] === 0 && d.degrees[1] === 0 && d.push === 0; }, door.code, 3);
    const w = await watched(), bang = await G(([m, c]) => window.__heard.slice(m).filter((e) => e.what === 'fire door bangs' && e.door === c).length, [m, door.code]);
    await pictures(2); await shot(`${name}, behind the walker`);
    return { from, to, before: before.degrees, inTheDoorway: mid.degrees, pushed: w.push.filter((v) => v !== 0), least: w.lo, most: w.hi, pictures: w.pictures, reachedTheDoorway: inDoor, through, playerAt: [+me.x.toFixed(2), +me.z.toFixed(2)], shutAgain, bangs: bang };
  };
  const north = await walk([door.x, door.y + 2.2], [door.x, door.y - 3], `3 ${door.code} pushed from the corridor`);
  say('a shut pair swings away from the player who walks through from the corridor, to the far side and no further, never toward the walker, and shuts again behind',
    north.before.every((v) => v === 0) && north.through && north.pushed.join() === '-1' && north.least.every((v) => v === -LF.pushed) && north.most.every((v) => v === 0) && north.shutAgain, north);
  say('the bang the rules have is heard once for it', north.bangs === 1, { bangs: north.bangs });
  await P.pass(3.5);                                           // the rules let a door bang again 3 s after the last
  const south = await walk([door.x, door.y - 2.2], [door.x, door.y + 2.6], `4 ${door.code} pushed from the room`);
  say('from the room the same pair swings the other way, into the corridor, and shuts again behind',
    south.before.every((v) => v === 0) && south.through && south.pushed.join() === '1' && south.most.every((v) => v === LF.pushed) && south.least.every((v) => v === 0) && south.shutAgain, south);
  record.parts.pushed = { north, south };

  // ---- 4. a creature at a shut door: the same swing, no sound (a stand-in stood in the doorway: the rules are not told of it)
  await put(door.x - 0.2, door.y + 2.4, door.x, door.y); await pictures(3);
  const m4 = await G(() => window.__heard.length), d4 = await one();
  const stoodOk = await G(([x, z]) => window.__game.stand('lamp', x, z, x, z + 3), [door.x, d4.z + 0.6]);
  const swung = await until(([c, to]) => { const d = window.__game.things().leaves.find((q) => q.code === c); return d.degrees[0] === to && d.degrees[1] === to; }, [door.code, -LF.pushed], 3);
  const l4 = await one(); await pictures(2); await shot(`5 ${door.code}, the Lamplighter 0.6 m in front of the shut leaves`);
  await G(() => window.__game.stand('lamp'));
  const back = await until((c) => { const d = window.__game.things().leaves.find((q) => q.code === c); return d.degrees[0] === 0 && d.degrees[1] === 0 && d.push === 0; }, door.code, 3);
  const sounds4 = await G((m) => window.__heard.slice(m).map((e) => e.what), m4);
  say('a creature that comes to a shut pair swings it the same way, and it shuts again when the creature is gone', stoodOk && swung && l4.push === -1 && back, { stood: stoodOk, degreesWithTheCreatureThere: l4.degrees, shutAgain: back });
  say('no sound is made for it', sounds4.length === 0, { heard: sounds4 });
  record.parts.creature = { stoodAt: [door.x, +(d4.z + 0.6).toFixed(3)], degrees: l4.degrees, shutAgain: back, heard: sounds4 };

  // ---- 4b. R305: a hand at a shut door pushes the leaves as a walker does and no more. A made-up source that stands still and
  // tells where its two hands are (as a headset's does: `hand` the left, `beam.from` the right), the body 2.2 m off the plane,
  // further than a walker pushes from: each hand alone within stage.leaf.near swings them away, and they shut when it is drawn back
  {
    await put(door.x, door.y + 2.2, door.x, door.y); await pictures(3);
    const m5 = await G(() => window.__heard.length), d5 = await one(), far = +(d5.z + 2.0).toFixed(3), near = +(d5.z + LF.near - 0.4).toFixed(3);
    const hands = (left, right) => G(([l, r]) => { window.__hands = { l, r }; return window.__game.source(window.__handSource ??= { name: 'a test of two hands',
      read: () => ({ move: [0, 0], turn: [0, 0], pace: 'walk', crouch: false, flashlight: false, use: false, grab: false, throw: false, tablet: false, cam: -1,
        hand: window.__hands.l, beam: window.__hands.r ? { dir: [0, 0, -1], from: window.__hands.r } : null }) }); }, [left, right]);
    const isShut = () => until((c) => { const d = window.__game.things().leaves.find((q) => q.code === c); return d.degrees[0] === 0 && d.degrees[1] === 0 && d.push === 0; }, door.code, 3);
    const isOpen = () => until(([c, to]) => { const d = window.__game.things().leaves.find((q) => q.code === c); return d.degrees[0] === to && d.degrees[1] === to; }, [door.code, -LF.pushed], 3);
    const rows = [];
    for (const [name, l, r] of [['both hands held back', [door.x - 0.2, 1.2, far], [door.x + 0.2, 1.2, far]], ['the left hand held out', [door.x - 0.2, 1.2, near], [door.x + 0.2, 1.2, far]],
      ['both hands held back again', [door.x - 0.2, 1.2, far], [door.x + 0.2, 1.2, far]], ['the right hand held out', [door.x - 0.2, 1.2, far], [door.x + 0.2, 1.2, near]], ['no hands told of', null, null]]) {
      const set = await hands(l, r), out = /held out/.test(name), ok = set && (out ? await isOpen() : await isShut()), d = await one();
      rows.push({ hands: name, left: l, right: r, degrees: d.degrees, push: d.push, ok });
      if (out) { await pictures(2); await shot(`5b ${door.code}, ${name}, the body 2.2 m off`); }
    }
    const given = await G(() => window.__game.source(null)), me5 = (await state()).player, sounds5 = await G((m) => window.__heard.slice(m).map((e) => e.what), m5);
    say('R305: each hand alone, held within stage.leaf.near of a shut pair while the body stands further off, swings the leaves away as a walker does; they shut when it is drawn back, and with no hand told of',
      rows.every((q) => q.ok) && given && Math.abs(me5.z - (d5.z + 2.2)) < 0.3, { bodyOffThePlane: +(me5.z - d5.z).toFixed(2), handOffThePlane: +(near - d5.z).toFixed(2), rows });
    say('no sound is made for a hand', sounds5.length === 0, { heard: sounds5 });
    record.parts.hands = { rows, heard: sounds5 };
  }

  // ---- 5. J10 fixed: they stand open again
  const things = await G(() => window.__game.things()), f = things.faults.find((q) => q.code === 'J10');
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let words = null;
  const places = [f.node]; for (const r of [0.7, 1.0, 0.45, 1.2]) for (let k = 0; k < 12; k++) places.push([f.x + Math.cos(k * Math.PI / 6) * r, f.z + Math.sin(k * Math.PI / 6) * r]);
  for (const p of places) {
    if (!(await put(p[0], p[1], f.x, f.z))) continue;
    if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(f.fix), 0.5)) { words = await G(() => window.__game.screen().prompt); break; }
  }
  const me = (await state()).faults.find((q) => q.code === 'J10');
  await P.down('KeyE');
  const fixed = await until(() => window.__game.night().faults.find((q) => q.code === 'J10').fixedAt >= 0, null, me.secs + 5);
  await P.up('KeyE');
  const opened = await until(() => window.__game.night().effects.fireDoors === false, null, 3) && await P.pass(LF.shut * 2 + 0.5) && true;
  const l5 = await leaves();
  say('once J10 is fixed every leaf stands open again as before', !!words && fixed && opened && all(l5, stands), { words, fixed, leaves: l5.map((d) => d.code + ' ' + d.degrees.join('/')).join(', ') });
  await put(HERE[0], HERE[1], door.x, door.y); await pictures(3); await shot(`6 ${door.code} from the corridor, open again`);
  record.parts.fixed = l5;
  say('the page gave no error', errors.length === 0, { errors: errors.slice(0, 5) });
} catch (e) { say('the check ran to its end', false, { error: String(e.message ?? e) }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.writeFileSync(path.join(ROOT, 'out/leaves.json'), JSON.stringify(record, null, 1));
const ok = checks.filter((c) => c.ok).length;
console.log(`LEAVES ${pass ? 'PASS' : 'FAIL'}: ${ok} of ${checks.length} checks, seed ${seed}, door ${door.code}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/leaves.json. Pictures: out/work/leaves/.`);
process.exit(pass ? 0 : 1);
