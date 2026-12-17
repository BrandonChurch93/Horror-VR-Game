// node tools/parts.mjs           R300 (mail 250 of Dec 14, 2026): the parts of a fault that the fix moves, in the real 3D game in the
//                                test browser, on real keys. A room that builds such a part (a lever, a button) lists it in the
//                                field `move` of the fault's line of own_things; the night shows the part, poses it from the work on
//                                the fault and tells where the hand takes it (window.__game.things().grips; game.things.grips()).
//                                The fault tried is J1 (the main breaker, Plant room), the trial of mail 250, or the one named.
//                                Pictures in out/work/parts/; the record is out/parts.json.
//   --fault J10                  the fault tried (else J1). Every part of its line is held against this check's own sum, each
//                                for its own share of the work in the order of the list (R328: the fire panel, two parts).
//   --seed N                     the night (else the first one, found in Node, whose one fault is J1 for a player who waits at the
//                                map's start: the rules break no fault within jobs.minWalk of the player; for a fault that near
//                                the start the player waits at the place of the fault farthest from it)
//   --tier quest | desktop       the setting (else the page's own)
//
// The line of J1: the room's own, read from data/rooms/plant.json, when it has the field `move` and the build holds its body
// (data/props.json); else a made-up line with a body of the night's that the build does hold, so that the sums are tried all the
// same (the record says which). Then, in the same night, a made-up line of two parts (a slide with three quarters of the work and
// a second slide, a button) on two bodies the build holds: the kinds and the shares. The form has two kinds, turn and slide (mail 303).
//
// What a test may do that a player cannot, and nothing else: `put` stands the player at a place, `set` changes rules numbers before
// the night starts (one fault, early; the three wakes put off), and `own` puts a record of what the rooms draw themselves in place
// of the page's. These are not balanced nights.
import fs from 'node:fs';
import path from 'node:path';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing, WALL } from './lib/play.mjs';
import { ownThings, movesOf } from '../src/game/own.js';

const a = args({});
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rules = read('config/rules.json'), map = read('data/map.json'), PROPS = read('data/props.json');
const MV = rules.stage.move, CODE = a.fault ? String(a.fault) : 'J1', job = map.jobs.find((j) => j.code === CODE);
if (!job) throw new Error('the map has no fault ' + CODE);
const dir = path.join(ROOT, 'out/work/parts');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const size = { width: 960, height: 540 }, T0 = Date.now();
// where the player waits for the fault: the map's start, or, for a fault so near the start that the rules would not break it
// there (jobs.minWalk), the place of the fault that is farthest from it
const FIRST = 12, farthest = map.jobs.reduce((b, j) => (Math.hypot(j.x - job.x, j.y - job.y) > Math.hypot(b.x - job.x, b.y - job.y) ? j : b), job);
const atStart = Math.hypot(map.start.x - job.x, map.start.y - job.y) > rules.jobs.minWalk + 5, HERE = atStart ? [map.start.x, map.start.y] : [farthest.x, farthest.y];
const WAITS = atStart ? 'the map\'s start' : `the place of ${farthest.code}, the fault farthest from it`;
const SETS = [['wakes.0', 1e6], ['wakes.1', 1e6], ['wakes.2', 1e6], ['jobs.count', 1], ['jobs.first', FIRST], ['jobs.tail', rules.night - FIRST - 1], ['jobs.jitter', 0]];

let pass = true; const checks = [], record = { fault: CODE, move: Object.fromEntries(Object.entries(MV).filter(([k]) => k !== '_note')), parts: {} };
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };

// where a body of the night's stands as built: [x, y, z] and its turn about the upright, degrees (data/props.json)
const placeOf = (name) => { const [id, code] = name.split('@'), at = PROPS[id]?.place?.find((p) => p.code === code); return at ? { at: [at.x, at.y ?? 0, at.z], rot: at.rot ?? 0 } : null; };
// where the grip of a part is in the world with the part at `value`: the sum of this check, apart from the game's (own.js: the grip
// is given in the part's own space with the part at `from` and moves with it)
const rad = Math.PI / 180;
const about = (ax, v, d) => { const c = Math.cos(d * rad), s = Math.sin(d * rad), [x, y, z] = v; return ax === 0 ? [x, y * c - z * s, y * s + z * c] : ax === 1 ? [x * c + z * s, y, -x * s + z * c] : [x * c - y * s, x * s + y * c, z]; };
const gripAt = (p, value) => {
  const h = placeOf(p.name), ax = p.axis.indexOf(1), d = value - p.from;
  const g = p.kind === 'turn' ? about(ax, p.grip, d) : p.grip.map((v, i) => v + (i === ax ? d : 0)), w = about(1, g, h.rot);
  return [h.at[0] + w[0], h.at[1] + w[1], h.at[2] + w[2]];
};
const near = (u, v, by = 2e-3) => !!u && !!v && Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) <= by;
const r3 = (v) => v && v.map((x) => +x.toFixed(4));

// ---- the line of J1
const roomFile = path.join(ROOT, 'data/rooms', job.room + '.json');
const own = fs.existsSync(roomFile) ? (JSON.parse(fs.readFileSync(roomFile, 'utf8')).own_things ?? []).find((l) => l.code === CODE) : null;
const real = !!own?.move && own.move.every((m) => placeOf(`${m.body}@${CODE}`));
const STAND = ['cart_fallen@N12', 'chairs_fallen@N13'].filter(placeOf);
if (!real && !STAND.length) throw new Error('the build holds neither the room\'s own part nor a body to try the sums on');
const tell = own?.tell ?? [(job.wx ?? job.x) - 0.07, 1.4, (job.wy ?? job.y) - 0.28], face = own?.face ?? [-1, 0];
let line;
if (real) {
  const got = ownThings({ [job.room]: { own_things: [own] } }, [job.room], map, rules.stage.switchAt);
  say(`the room's own line of ${CODE} (data/rooms/${job.room}.json) is one the night takes, with its parts`, got.refused.length === 0 && !!got.by.get(CODE)?.move?.length, { line: own, refused: got.refused });
  line = got.by.get(CODE);
} else {
  line = { code: CODE, kind: 'fault', tell, face, move: [{ name: STAND[0], kind: 'turn', axis: [1, 0, 0], from: 100, to: 0, grip: [0, -0.2758, 0.2314], back: false, lo: 0, hi: 1 }] };
  say(`no line of ${CODE} with the field move and a body the build holds: a made-up line is tried, the lever's own numbers on the body ${STAND[0]}`, true, { roomsOwnLine: own ?? null, line });
}
// Is the room's line folded into data/rooms.json, which the page reads? Then the page shows the part by its own record and
// this check puts no record on before it has looked (R318, the fold of the Play settings builder).
const foldedLine = real ? ownThings(JSON.parse(fs.readFileSync(path.join(ROOT, 'data/rooms.json'), 'utf8')), [job.room], map, rules.stage.switchAt).by.get(CODE) : null;
const folded = !!foldedLine?.move && JSON.stringify(foldedLine.move) === JSON.stringify(line.move);
record.line = { roomsOwn: real, pagesOwnRecord: folded, line };
const part = line.move[0], parts = line.move;
// every part against this check's own sum, the work on the fault being `w` of the whole (1: not broken, or fixed): part i has
// come k = (w - lo) / (hi - lo) of its way, held to 0 and 1, and its grip is where gripAt has it. A grip is held to a tenth of
// the part's own way, and to 2 mm at the most (the button of a panel goes in 3 mm).
// A grip that lies on the part's own axis does not move at all (the key of the case in Antiquities, turned by the fingers): it
// is held to 1 mm, which is what the sum's own rounding to three places can come to.
const wayOf = (p) => { const u = gripAt(p, p.from), v = gripAt(p, p.to); return Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]); };
// A part that goes back by itself (`back`: a button, a key) is in only while the hand is at the work (`working`) and the work
// is in its share; at any other time it is at `from`.
// Mail 491 of Dec 15: a part moves with the work, from the step of the rules that counts the first quarter second to the step
// that has the fault fixed, so its way is gone in the fix's seconds less one step. `pic(w)`: the work as a picture has it (0 to
// 1) when the count stands at the share w of the fix and the last step of the rules is drawn out; SECS: the seconds of the fix,
// once the fault has broken (before it only 0 and 1 are asked, which stay 0 and 1).
let SECS = null;
const pic = (w) => (SECS && SECS > rules.dt ? Math.max(0, Math.min(1, (w * SECS) / (SECS - rules.dt))) : w);
const shareOf = (p, w) => Math.max(0, Math.min(1, (w - p.lo) / (p.hi - p.lo)));
// R405 (lead mails 576 and 578 of Dec 16): each part goes its way inside its own share of the count, from lo x secs to hi x secs,
// and only the last part of a line ends one step early; a last part with no way left (a share of one step or less) stands at
// `from` until the fault is fixed. `kOf(list, i, count)`: how far part i of the line has come with the count at `count` of the
// fix and the last step of the rules drawn out. For a line of one part this is the sum of before, to the last place. The sum of
// before for a line of more parts (`before405`: the count over secs less one step across the whole fix, then the share) is kept
// and written into the record beside every sum of this check as `beforeR405`: the poses that were expected until R405.
const endOf = (list, i) => (i === list.length - 1 ? SECS - rules.dt : list[i].hi * SECS);
const kOf = (list, i, count) => { if (!(SECS && SECS > rules.dt)) return shareOf(list[i], count); const a = list[i].lo * SECS, b = endOf(list, i); return b > a ? Math.max(0, Math.min(1, (count * SECS - a) / (b - a))) : 0; };
const inOf = (list, i, count) => (SECS && SECS > rules.dt ? count * SECS < endOf(list, i) : count < list[i].hi);
const before405 = (count, working = false) => parts.map((p) => { const w = pic(count), k = !p.back || (working && w < p.hi) ? shareOf(p, w) : 0; return { body: p.name, progress: +k.toFixed(6), at: r3(gripAt(p, p.from + (p.to - p.from) * k)) }; });
const sumAt = (count, working = false) => parts.map((p, i) => { const k = !p.back || (working && inOf(parts, i, count)) ? kOf(parts, i, count) : 0; return { body: p.name, progress: +k.toFixed(6), at: r3(gripAt(p, p.from + (p.to - p.from) * k)) }; });
const OLD = (count, working = false) => (parts.length > 1 ? { beforeR405: before405(count, working) } : {});
const REST = parts.map((p) => (p.back ? 0 : 1)), anyBack = parts.some((p) => p.back);
const allAt = (g, w, working = false) => Array.isArray(g) && g.length === parts.length && sumAt(w, working).every((q, i) => g[i].body === q.body && Math.abs(g[i].progress - q.progress) < 1e-5 && near(g[i].at, q.at, Math.max(1e-3, Math.min(2e-3, wayOf(parts[i]) / 10))));
const told = (g) => g.map((q) => ({ body: q.body, progress: +q.progress.toFixed(6), value: +q.value.toFixed(5), at: r3(q.at) }));

// the field in Node: what own.js takes and what it refuses
{
  const good = movesOf(CODE, [{ body: 'a', kind: 'slide', axis: 'y', from: 0, to: 0.1, grip: [0, 0, 0], share: 3 }, { body: 'b', kind: 'slide', axis: 'z', from: 0, to: -0.01, grip: [0, 0, 0.02] }]);
  say('the field move: two parts with shares 3 and 1 are taken in order, the first for the work from 0 to 0.75 and the second from 0.75 to 1',
    Array.isArray(good) && good.length === 2 && good[0].name === `a@${CODE}` && good[0].lo === 0 && good[0].hi === 0.75 && good[1].lo === 0.75 && good[1].hi === 1 && good[0].axis.join() === '0,1,0', { parts: good });
  const kinds = movesOf(CODE, [{ body: 'a', kind: 'slide', axis: 'y', from: 0, to: 0.1, grip: [0, 0, 0] }, { body: 'b', kind: 'turn', axis: 'x', from: 90, to: 0, grip: [0, 0, 0] }, { body: 'c', kind: 'slide', axis: 'y', from: 0, to: 0.1, grip: [0, 0, 0], back: false }, { body: 'd', kind: 'turn', axis: 'x', from: 90, to: 0, grip: [0, 0, 0], back: true }]);
  say('the field back: left out, a slide goes back by itself and a turn stays; a part that says true or false is taken at its word', Array.isArray(kinds) && kinds.map((k) => k.back).join() === 'true,false,false,true', { back: Array.isArray(kinds) ? kinds.map((k) => [k.name, k.kind, k.back]) : kinds });
  const ok = { body: 'a', kind: 'turn', axis: 'x', from: 0, to: 1, grip: [0, 0, 0] };
  const bad = [[], 'lever', [{ ...ok, body: '' }], [{ ...ok, kind: 'spin' }], [{ ...ok, axis: 'w' }], [{ ...ok, from: null }], [{ ...ok, grip: [0, 0] }], [{ ...ok, share: 0 }], [{ ...ok, back: 'yes' }]].map((m) => movesOf(CODE, m));
  const cam = map.cams.find((c) => c.room !== job.room);
  const lines = ownThings({ [job.room]: { own_things: [{ code: CODE, tell, face, move: [{ ...ok, kind: 'spin' }] }] }, [cam.room]: { own_things: [{ code: cam.code, tell: [cam.x, cam.h, cam.y], face: [1, 0], move: [ok] }] } }, [job.room, cam.room], map, rules.stage.switchAt);
  say('the field move: each of nine made-up mistakes is refused with its reason, a line with a mistaken move is not taken (the box stays), and a camera cannot have one',
    bad.every((b) => typeof b === 'string') && movesOf(CODE, undefined) === null && lines.by.size === 0 && lines.refused.length === 2, { why: bad, refused: lines.refused });
}

// the first night whose one fault is J1 for a player who waits at the map's start
async function seedOf() {
  const { createSim } = await import('../src/sim/night.js');
  const { loadWorld } = await import('./lib/world-node.mjs');
  const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 }));
  const cfg = structuredClone(rules); delete cfg._from;
  cfg.wakes = [1e6, 1e6, 1e6]; Object.assign(cfg.jobs, { count: 1, first: FIRST, tail: rules.night - FIRST - 1, jitter: 0 });
  for (let s = 1; s < 5000; s++) {
    const n = sim.openNight(cfg, null, s, { tell: true });
    for (let i = 0; i < (FIRST + 1) * 4; i++) n.tick({ x: HERE[0], y: HERE[1] });
    if (n.jobs[0]?.code === CODE) return s;
  }
  throw new Error('no night found whose first fault is ' + CODE);
}
const seed = a.seed !== undefined ? Number(a.seed) : await seedOf();
record.seed = seed;

const site = await serve({ dist: !!a.dist }), browser = await launch();
let anew = 0;
try {
  const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, ...(a.tier ? { tier: a.tier } : {}) }, size);
  const P = await playing(page), { G } = P;
  // told with an error, to find its cause: how often the page was loaded anew after the check opened it (it should never be)
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) anew++; });
  const until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok;
  for (const [p, v] of SETS) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
  const page0 = await G(() => window.__game.own());
  const lines = (l) => G((l) => window.__game.own({ by: l.map((q) => [q.code, q]), fittings: {} }), l);
  // the parts of this check's fault only: a page whose rooms carry parts for other faults tells of those too
  await G((c) => { window.__mine = () => window.__game.things().grips.filter((g) => g.code === c); return true; }, CODE);
  const grips = () => G(() => window.__mine());
  const state = () => G(() => window.__game.night());
  const shot = (name) => page.screenshot({ path: path.join(dir, name + '.jpg'), type: 'jpeg', quality: 88 });
  const pictures = async (n = 2) => { const p = (await P.now()).pictures; return page.waitForFunction((to) => window.__game.clock().pictures >= to, p + n, { timeout: WALL }).then(() => true, () => false); };
  const put = (x, z, fx, fz, fy) => G(([x, z, fx, fz, fy]) => window.__game.put(x, z, fx, fz, fy), [x, z, fx, fz, fy]);
  const shown = (name) => G((n) => window.__play.props.list().find((b) => b.name === n)?.shown ?? null, name);
  // watches part 0 from now on, every picture, in the page: the body steps gone by and its progress. `pace(rows, rate)`: the
  // most the progress went on and went back between two pictures, held against the most the pace allows in the game's own time
  // between them (rate: of the whole way a second; one body step more for the part of a step a picture is drawn at). The test
  // browser draws few pictures a second, so a step from one picture to the next is as large as the time between them.
  const watch = () => G(() => {
    const w = window.__watch = { rows: [], work: [], on: true };
    const tick = () => {
      if (!w.on) return; const g = window.__mine();
      if (g[0] && w.rows.length < 4000) {
        w.rows.push([window.__game.clock().steps, ...g.map((q) => q.progress)]);
        // beside each row: how far the fix of this fault has come (0 to 1) and whether a hand is at it, at that picture
        const n = window.__game.night(), f = n?.faults.find((q) => q.code === g[0].code); w.work.push(f ? [f.worked / f.secs, n.player.fixing === f.code, f.fixedAt >= 0] : [null, false, false]);
      }
      requestAnimationFrame(tick);
    };
    tick(); return true;
  });
  const watched = () => G(() => { const w = window.__watch; w.on = false; return w.rows; });
  const workOf = () => G(() => window.__watch.work);
  const pace = (rows, rate, col = 1) => {
    const o = { pictures: rows.length, least: Infinity, most: -Infinity, mostOn: 0, mostBack: 0, overThePace: 0, moved: 0 };
    rows.forEach((row, i) => {
      const n = row[0], k = row[col];
      o.least = Math.min(o.least, k); o.most = Math.max(o.most, k); if (!i) return;
      const d = k - rows[i - 1][col], may = (n - rows[i - 1][0] + 1) / 60 * rate + 1e-9;
      if (d) o.moved++; o.mostOn = Math.max(o.mostOn, d); o.mostBack = Math.max(o.mostBack, -d); if (Math.abs(d) > may) o.overThePace++;
    });
    return o;
  };

  // ---- 1. at the title, and in the night before the fault: the part is shown and stands at `to` (a part that goes back by
  // itself: at `from`)
  if (folded) say(`the page's own record (data/rooms.json) lists ${CODE} with the parts of the room's line: the page leaves ${CODE} to the room and tells of its grip before this check has put any record on`,
    page0.things.includes(CODE) && (await grips()).some((g) => g.body === part.name), { leftToTheRooms: page0.things, grips: (await grips()).map((g) => g.body) });
  const set0 = folded ? page0 : await lines([line]);
  await pictures(3);
  const all0 = await grips(), g0 = all0[0], want0 = gripAt(part, part.to);
  let shown0 = true; if (real) for (const p of parts) if ((await shown(p.name)) !== true) shown0 = false;
  const RESTS = anyBack ? (parts.every((p) => p.back) ? 'at `from`, out, as a part does that goes back by itself' : 'at rest (`to`, or `from` for a part that goes back by itself)') : 'at `to`';
  say(`at the title ${parts.length === 1 ? 'the part is shown and stands' : `each of the ${parts.length} parts is shown and stands`} ${RESTS}, its grip where this check's own sum has it`, !!g0 && g0.body === part.name && allAt(all0, 1) && shown0,
    { taken: set0, grips: told(all0), sum: sumAt(1) });
  await P.click();
  if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
  const fault = (await G(() => window.__game.things())).faults.find((q) => q.code === CODE);
  const out = line.face ?? face, eye = [fault.x + out[0] * 1.3 + out[1] * 0.65, fault.z + out[1] * 1.3 - out[0] * 0.65], look = [fault.x + out[0] * 0.1, fault.z + out[1] * 0.1];
  const stoodAt = (await put(eye[0], eye[1], look[0], look[1], 1.25)) ? eye : (await put(fault.node[0], fault.node[1], fault.x, fault.z, 1.25)) ? fault.node : null;
  if (!(await G(() => window.__game.night().player.flashlight))) await P.tap('KeyF');
  await pictures(3);
  const all1 = await grips(), g1 = all1[0], boxes1 = await G(() => window.__game.own());
  say(`in the night, before the fault, it stands ${RESTS} and the night's box of the fault is left out`, !!g1 && allAt(all1, 1) && boxes1.things.includes(CODE), { stoodAt, grips: told(all1), leftToTheRooms: boxes1.things });
  await shot(`1 ${CODE} before the fault, the part at to`);
  // back to the map's start before the fault breaks: the rules break no fault near the player, and the night was found for a player there
  const back = await put(HERE[0], HERE[1], HERE[0], HERE[1] - 3), t1 = (await state()).t;
  say(`the player waits at ${WAITS} before the fault breaks`, back && t1 < FIRST - 1, { at: HERE, secondsOfTheNight: t1, theFaultBreaksAt: FIRST });
  record.parts.before = { title: g0, night: g1 };

  // ---- 2. the fault starts: the part falls to `from`
  await watch();
  const broke = await until((c) => window.__game.night().faults.some((q) => q.code === c && q.fixedAt < 0), CODE, FIRST + 6);
  const fell = await until(() => window.__mine().every((g) => g.progress === 0), null, MV.trip + 2);
  const w2 = pace(await watched(), 1 / MV.trip), all2 = await grips(), g2 = all2[0], want2 = gripAt(part, part.from), s2 = await state();
  say(part.back ? `the one fault of this night is ${CODE}; when it starts every part is at \`from\`, and the first, which goes back by itself, was out before and did not move`
    : `the one fault of this night is ${CODE}; when it starts the part falls to \`from\` in the time config/rules.json gives (stage.move.trip), never on its way back up and never faster than that`,
    broke && fell && s2.faults.length === 1 && g2.value === part.from && near(g2.at, want2) && allAt(all2, 0) && w2.mostOn === 0 && (part.back ? w2.mostBack === 0 : w2.mostBack > 0) && w2.overThePace === 0,
    { faults: s2.faults.map((f) => f.code), grips: told(all2), sum: sumAt(0), watched: w2 });
  if (stoodAt) { await put(stoodAt[0], stoodAt[1], look[0], look[1], 1.25); await pictures(3); } await shot(`2 ${CODE} broken, the part at from`);
  record.parts.broken = { grip: g2, watched: w2 };

  // ---- 3. the fix, on the key: the part follows the work, stays where it is when the key is let go, and ends at `to`
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let words = null;
  const places = [fault.node]; for (const r of [0.7, 1.0, 0.45, 1.2]) for (let k = 0; k < 12; k++) places.push([fault.x + Math.cos(k * Math.PI / 6) * r, fault.z + Math.sin(k * Math.PI / 6) * r]);
  for (const p of places) {
    if (!(await put(p[0], p[1], fault.x, fault.z))) continue;
    if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(fault.fix), 0.5)) { words = await G(() => window.__game.screen().prompt); break; }
  }
  const secs = s2.faults[0].secs; SECS = secs;
  await watch();
  const step0 = (await state()).step;
  // A fault whose parts all stay runs as a player has it up to the step at which the work can first have come to a half, and
  // is held there (`holdAt`, R199; set before the key goes down), so the hand is let go at the half however slowly the test
  // browser answers: a short fix (J12, 2 s) ran on to seven eighths in some runs, and the hold of step 5 had one step left.
  if (!anyBack) await G((n) => window.__game.holdAt(n), step0 + Math.round(secs / 2 / rules.dt));
  await P.down('KeyE');
  // A fault with parts that go back by themselves is led step by step of the rules (`holdAt`, R199): held, one step on, held
  // again, with pictures drawn at each. So every share the work comes into has pictures of its own, however few the test
  // browser draws a second, and the check below does not hang on the luck of a picture falling into a share of one second.
  let half = false;
  if (anyBack) {
    for (let k = 0; k < (secs + 3) / rules.dt && !half; k++) {
      const to = (await state()).step + 1; await G((n) => window.__game.holdAt(n), to);
      if (!(await page.waitForFunction((n) => window.__game.night().step >= n, to, { timeout: WALL }).then(() => true, () => false))) break;
      await pictures(2);
      half = await G(([c, s]) => window.__game.night().faults.find((q) => q.code === c).worked >= s / 2, [CODE, secs]);
    }
    await P.up('KeyE'); await G(() => window.__game.holdAt());
  } else {
    // from the held step on, one step at a time until the work has come to a half
    let to = step0 + Math.round(secs / 2 / rules.dt);
    for (let k = 0; k < (secs + 3) / rules.dt && !half; k++) {
      if (!(await page.waitForFunction((n) => window.__game.night().step >= n, to, { timeout: WALL }).then(() => true, () => false))) break;
      await pictures(2);
      half = await G(([c, s]) => window.__game.night().faults.find((q) => q.code === c).worked >= s / 2, [CODE, secs]);
      if (!half) { to++; await G((n) => window.__game.holdAt(n), to); }
    }
    await P.up('KeyE'); await G(() => window.__game.holdAt());
  }
  await P.pass(0.6);
  const s3 = await state(), all3 = await grips(), g3 = all3[0], worked3 = s3.faults[0].worked / secs;
  await P.pass(0.5);
  const all3b = await grips(), rows3 = await watched(), work3kept = await workOf(), workOf3 = async () => work3kept, w3 = pace(rows3, 1 / (endOf(parts, 0) - part.lo * secs));
  say(`held for half the fix and let go: ${anyBack ? 'a part that goes back by itself is out again, and any other stands as far along as its own share of the work has come and stays there' : parts.length === 1 ? 'the part stands as far along as the work has come and stays there, its grip moved with it' : 'each part stands as far along as its own share of the work has come, in the order of the list, and stays there, its grip moved with it'}`,
    !!words && half && worked3 >= 0.5 && worked3 < 1 && allAt(all3, worked3) && all3b.every((g, i) => g.progress === all3[i].progress) && (part.back || !near(g3.at, want2, Math.min(0.05, wayOf(part) / 2))),
    { words, workedOfTheFix: +worked3.toFixed(3), shares: parts.map((p) => [p.lo, p.hi]), grips: told(all3), sum: sumAt(worked3), ...OLD(worked3), aLittleLater: all3b.map((g) => g.progress) });
  if (anyBack) {
    // what was seen while the key was held: the most each part was in, and the most that were in at once (more than half their way)
    const most = parts.map((p, i) => Math.max(0, ...rows3.map((r) => r[1 + i]))), atOnce = Math.max(0, ...rows3.map((r) => parts.filter((p, i) => p.back && r[1 + i] > 0.5).length));
    // judged by the pictures that fell in a part's share while the hand was at the work: the pictures of a step of the rules
    // whose two counts, the one before it and the one after, the picture's work has both inside the share (the test browser draws few pictures a
    // second, so a share of one second may have none: then nothing is said of that part, and its count is told as 0)
    const work3 = await workOf(), inShare = parts.map((p, i) => rows3.map((r, k) => k).filter((k) => work3[k] && work3[k][1] && work3[k][0] - rules.dt / secs > p.lo + 1e-9 && inOf(parts, i, work3[k][0])));
    const turn = parts.every((p, i) => !p.back || (inShare[i].every((k) => rows3[k][1 + i] > 0) && (p.lo >= worked3 ? most[i] === 0 : true)));
    say('while the key was held each part that goes back by itself was in at every picture that fell in its share of the work, in the order of the list; one whose share the work had not reached stayed out, and no two were in at once',
      rows3.length >= 3 && work3.length === rows3.length && turn && atOnce <= 1 && parts.some((p, i) => p.back && inShare[i].length > 0 && most[i] > 0), { secondsOfTheFix: secs, pictures: rows3.length, picturesInItsShare: inShare.map((q) => q.length), mostIn: most.map((m) => +m.toFixed(3)), shares: parts.map((p) => [p.lo, p.hi]), mostInAtOnce: atOnce });
  } else say('while the key was held the first part went on from picture to picture, never back and never faster than the work itself goes (its whole way in its share of the seconds of the fix)',
    w3.moved >= 2 && w3.mostBack === 0 && w3.mostOn > 0 && w3.overThePace === 0, { secondsOfTheFix: secs, watched: w3 });
  if (stoodAt) { await put(stoodAt[0], stoodAt[1], look[0], look[1], 1.25); await pictures(3); await shot(`3 ${CODE} half fixed, the part half way`); }
  record.parts.half = { grip: g3, watched: w3 };

  // ---- 4. in the same night, two made-up lines of two parts on two bodies the build holds, both parts slides (the second a
  // button: mail 303). The work stands where the key was let go, at a half and more. With shares 3 and 1 the first part is two
  // thirds of its way and more and the button is out; with shares 1 and 3 the first is at its end and the button a third of
  // its way and more. No key is held: the fix is short, and a part of it cannot be held to the step in a slow browser.
  // Where a slow browser let the key go late in a short fix (the work of the picture at three quarters or more: atTheCut), the
  // first part of shares 3 and 1 is at its end and the button has begun; the sum says where, and the rows are held to the sum.
  const two = [part.name, ...STAND].filter((n, i, l) => l.indexOf(n) === i).slice(0, 2);
  if (two.length === 2) {
    const mk = (cut) => ({ code: CODE, kind: 'fault', tell, face, move: [{ name: two[0], kind: 'slide', axis: [0, 1, 0], from: 0, to: 0.3, grip: [0.1, 0.2, 0], back: false, lo: 0, hi: cut }, { name: two[1], kind: 'slide', axis: [0, 0, 1], from: 0, to: -0.02, grip: [0, 1, 0.05], back: false, lo: cut, hi: 1 }] });
    const rows = [];
    for (const cut of [0.75, 0.25]) {
      const made = mk(cut); await lines([made]); await pictures(3);
      const q = await grips(), w = (await state()).faults[0].worked / secs, k0 = kOf(made.move, 0, w), k1 = kOf(made.move, 1, w), a0 = gripAt(made.move[0], 0.3 * k0), b0 = gripAt(made.move[1], -0.02 * k1);
      rows.push({ shares: cut === 0.75 ? '3 and 1' : '1 and 3', worked: +w.toFixed(3), atTheCut: w >= 0.75, beforeR405: { workOfThePicture: +pic(w).toFixed(4), first: +Math.min(1, pic(w) / cut).toFixed(4), second: +Math.max(0, (pic(w) - cut) / (1 - cut)).toFixed(4) }, sum: { first: +k0.toFixed(4), second: +k1.toFixed(4) }, ok: q.length === 2 && Math.abs(q[0].progress - k0) < 1e-6 && Math.abs(q[1].progress - k1) < 1e-6 && near(q[0].at, a0) && near(q[1].at, b0),
        first: q[0] && { progress: +q[0].progress.toFixed(4), value: +q[0].value.toFixed(4), at: r3(q[0].at) }, firstSum: r3(a0), second: q[1] && { progress: +q[1].progress.toFixed(4), value: +q[1].value.toFixed(4), at: r3(q[1].at) }, secondSum: r3(b0) });
    }
    say('two parts, both slides: with shares 3 and 1 the first stands as far as its three quarters of the work have come and the button is out; with shares 1 and 3 the first is at its end and the button as far in as its own three quarters have come; each grip where this check\'s own sum has it',
      rows.every((r) => r.ok) && rows[1].first.progress === 1 && rows[1].second.progress > 0.3 && (rows[0].atTheCut ? rows[0].first.progress === 1 : rows[0].second.progress === 0 && rows[0].first.progress > 0.6 && rows[0].first.progress < 1 && rows[1].second.progress < 1), { bodies: two, rows });
    record.parts.two = rows;
    await lines([line]); await pictures(3);
  } else say('two parts with shares: not tried, the build holds one body only', true, { bodies: two });

  // ---- 5. fixed: the part stands at `to`
  for (const p of places) { if (!(await put(p[0], p[1], fault.x, fault.z))) continue; if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E, held: ' + esc(fault.fix), 0.5)) break; }
  // led step by step of the rules, as above (`holdAt`, R199), with pictures at each: the last steps of the fix and the step
  // that has the fault fixed each have pictures of their own, however few the test browser draws a second
  await watch();
  await P.down('KeyE');
  let fixed = false;
  for (let k = 0; k < (secs + 5) / rules.dt && !fixed; k++) {
    const to = (await state()).step + 1; await G((n) => window.__game.holdAt(n), to);
    if (!(await page.waitForFunction((n) => window.__game.night().step >= n, to, { timeout: WALL }).then(() => true, () => false))) break;
    await pictures(2);
    fixed = await G((c) => window.__game.night().faults.find((q) => q.code === c).fixedAt >= 0, CODE);
  }
  await P.up('KeyE'); await G(() => window.__game.holdAt());
  const rows5 = await watched(), work5 = await workOf();
  const up = await until((rest) => window.__mine().every((g, i) => g.progress === rest[i]), REST, 2), all5 = await grips();
  say(`once the fault is fixed the part stands ${RESTS} again`, fixed && up && allAt(all5, 1), { fixed, grips: told(all5), sum: sumAt(1) });
  // Mail 491 of Dec 15: a part that stays where the work leaves it is with the work at every picture taken while the hand was
  // at the fix, in the first hold (from the start to a half and more) and in this one (to the end). A picture is drawn between
  // two steps of the rules: the part is no further back than the count before the last step has it and no further on than the
  // count itself (both through this check's own sum); it never goes back, and goes no faster from one picture to the next than
  // the work goes. The first picture that has the fault fixed has it at `to`: it is not behind the count when the fix ends.
  { const stay = parts.map((p, i) => i).filter((i) => !parts[i].back), eps = 1e-6, work3 = await workOf3();
    const rows = stay.map((i) => {
      const p = parts[i], sets = [[rows3, work3], [rows5, work5]];
      let held = 0, moving = 0, off = 0;
      for (const [rs, ws] of sets) rs.forEach((r, k) => {
        if (!(ws[k] && ws[k][1] && !ws[k][2])) return;
        const c = ws[k][0], lo = kOf(parts, i, c - rules.dt / secs), hi = kOf(parts, i, c), v = r[1 + i];
        held++; if (v > eps && v < 1 - eps) moving++; if (v < lo - eps || v > hi + eps) off++;
      });
      const first = rows5.findIndex((r, k) => work5[k] && work5[k][2]), w = pace(rows5.slice(0, first < 0 ? rows5.length : first + 1), endOf(parts, i) > p.lo * secs ? 1 / (endOf(parts, i) - p.lo * secs) : Infinity, 1 + i);
      return { body: p.name, picturesWithTheHandAtTheWork: held, ofThemWithThePartOnItsWay: moving, notBetweenTheTwoCounts: off, atTheFirstPictureFixed: first < 0 ? null : rows5[first][1 + i], theOneBefore: first > 0 ? +rows5[first - 1][1 + i].toFixed(4) : null, mostOn: +w.mostOn.toFixed(4), mostBack: w.mostBack, overThePace: w.overThePace,
        ok: held >= 3 && moving >= 1 && off === 0 && first >= 0 && rows5[first][1 + i] === 1 && w.mostBack === 0 && w.overThePace === 0 };
    });
    say(stay.length ? 'while the hand was at the fix, in both holds, each part that stays where the work leaves it was with the work at every picture: no further back than the count before the last step of the rules and no further on than the count itself; held to the end it never went back, went no faster from one picture to the next than the work goes, and stood at `to` in the first picture that had the fault fixed'
      : 'held to the end: every part of this fault goes back by itself, so none is held against the two counts', fixed && rows.every((r) => r.ok), { secondsOfTheFix: secs, pictures: [rows3.length, rows5.length], parts: rows });
    record.parts.withTheWork = rows; }
  // R369: each grip tells its part's share of the fault's count, and which part the count is in
  { const turn = (all) => all.map((g) => g.inTurn), want3 = parts.map((p) => worked3 >= p.lo && worked3 < p.hi);
    say('each grip tells its part\'s share of the fault\'s count (lo, hi) as the record has it; before the fault and once it is fixed the count is in no part; held for half the fix it is in the one part whose share the work is in (inTurn)',
      [all1, all3, all5].every((all) => all.length === parts.length && all.every((g, i) => g.lo === parts[i].lo && g.hi === parts[i].hi)) && turn(all1).every((t) => t === false) && turn(all5).every((t) => t === false) && turn(all3).every((t, i) => t === want3[i]) && want3.filter(Boolean).length === 1,
      { shares: all3.map((g) => [g.lo, g.hi]), workedOfTheFix: +worked3.toFixed(3), before: turn(all1), atHalf: turn(all3), wanted: want3, fixed: turn(all5) }); }
  record.parts.fixed = all5;

  // ---- 6. the record taken off: the part is left out, no grip is told of, the night's box is back; then the page's own again
  const off = await G(() => window.__game.own(null)); await pictures(2);
  const g6 = await grips(); let gone = true; if (real) for (const p of parts) if ((await shown(p.name)) !== false) gone = false;
  say('with the record taken off no grip is told of, the part is left out and the night\'s box stands again', g6.length === 0 && gone && !off.things.includes(CODE), { grips: g6.length, leftToTheRooms: off.things });
  if (stoodAt) { await put(stoodAt[0], stoodAt[1], look[0], look[1], 1.25); await pictures(3); await shot(`5 ${CODE} with the record taken off, the night's box`); }
  record.page = { leftToTheRoomsAsThePageWasMade: page0.things };
  say('the page gave no error', errors.length === 0, { errors: errors.slice(0, 5) });
} catch (e) { say('the check ran to its end', false, { error: String(e.message ?? e), pageLoadedAnew: anew }); }
finally { await browser.close(); await site.close(); }

record.checks = checks; record.pass = pass;
fs.writeFileSync(path.join(ROOT, 'out/parts.json'), JSON.stringify(record, null, 1));
console.log(`PARTS ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, seed ${seed}, fault ${CODE}, ${folded ? 'the page\'s own record' : real ? 'the room\'s own line, put on by the check' : 'a made-up line'}, ${((Date.now() - T0) / 60000).toFixed(1)} min. Record: out/parts.json. Pictures: out/work/parts/.`);
process.exit(pass ? 0 : 1);
