import { onHallRunner } from '../core/hall-runner.js';
import { ropeContact } from '../core/display-contact.js';
import { ARMOUR_STOP } from '../core/armour-patrol.js';

/* Horror VR Game: the night rules. The Round 15 simulator with a physical player for the browser and Node.
   `npm run balance -- --original` plays the same nights through the frozen Round 15 file and through this one and compares every result.
   One night = the player and the three creatures stepping through the Round 14 map four times a second.
   The creature rules are the ones on the map page, written out as numbers that can be turned up and down.
   The players are scripts, not people. Everything this produces is "measured in simulation", to be checked by play-testing. */

function rngOf(a) { a >>>= 0; return function () { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function merge(a, b) { const o = Array.isArray(a) ? a.slice() : Object.assign({}, a); for (const k of Object.keys(b || {})) o[k] = (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a && typeof a[k] === 'object') ? merge(a[k], b[k]) : b[k]; return o; }

/* ---------- every number that can be tuned (metres, seconds, metres a second) ---------- */
const BASE = {
  night: 720, dt: 0.25, exit: false,
  wakes: [0, 240, 480],                       // the three wake in a shuffled order at these times
  player: { walk: 2.0, run: 4.0, sneak: 1.0, hideEnter: 1.2, hideExit: 0.8 },
  jobs: { count: 3, first: 40, tail: 200, jitter: 15, minWalk: 25, mustFix: true },
  music: 14,                                  // warning music starts when one of the three is this close (walking distance)
  sting: 30,                                  // a scare sting when one of them starts to hunt you, heard this far off (0 = none)
  catchR: 1.0, pressure: 0.35, relief: 25,
  wakeClear: 0, wakeWait: 20, wakeTell: 5,    // with wakeClear > 0 none of them wakes while you are within that many metres; kept waiting wakeWait s it wakes anyway, taking wakeTell s over it
  solo: 0, soloR: 30,                         // turn-taking: while one of them is after you, each of the others turns away with this chance
  flash: { range: 14, half: 25 },
  lights: { hold: 25, cool: 45 },             // a room light stays on this long, then the old breaker pops and needs this long before it will take again
  statue: { chase: 3.2, patrol: 1.2, seeLit: 30, seeDark: 8, search: 12, softFind: 5, softRange: 9, linger: [4, 12] },
  lamp: { chase: 2.8, patrol: 1.4, lampR: 4.5, seeFlash: 30, seeTablet: 14, glow: 8, search: 10, snuff: 2, linger: [1, 5] },
  listener: { charge: 5.0, investigate: 2.6, patrol: 1.8, searchSpeed: 1.5, hearRun: 24, hearWalk: 9, hearSneak: 2.5, search: 10, sweep: 4, touch: 0.8, memory: 2.5, linger: [0, 3] },
  noise: { room: 12, next: 25, wing: 40, hideEntry: 12, fixLoud: 40, sw: 5, fireDoor: 25, water: 1.5, maskMusic: 0.5, maskHear: 0.5, paHear: 0.5, paMusic: 0.6 },
  faults: true,
};

/* ---------- three scripted players ---------- */
const SKILLS = {
  careless: { name: 'Careless', react: 1.6, reacq: 0.8, flashDuty: 0.9, tabletEvery: 70, tabletLen: 4, runShare: 0.35, bumpRun: 0.5, bumpWalk: 0.12, bumpAuto: 0.8, sneakMargin: -2, panic: 0.3, leaveWait: 3, idle: 'open', avoidPen: 0, useSwitch: false, startDelay: [4, 14], hideInView: true, loudStop: 1.6, stillMargin: 0.6, beamPass: 0, passWait: 99 },
  average: { name: 'Average', react: 0.9, reacq: 0.5, flashDuty: 0.55, tabletEvery: 35, tabletLen: 3, runShare: 0.1, bumpRun: 0.3, bumpWalk: 0.04, bumpAuto: 0.4, sneakMargin: 1, panic: 0.12, leaveWait: 5, idle: 'near', avoidPen: 20, useSwitch: true, startDelay: [2, 8], hideInView: false, loudStop: 2.8, stillMargin: 1.8, beamPass: 0.6, passWait: 6 },
  careful: { name: 'Careful', react: 0.5, reacq: 0.3, flashDuty: 0.2, tabletEvery: 18, tabletLen: 2, runShare: 0, bumpRun: 0.15, bumpWalk: 0.005, bumpAuto: 0.1, sneakMargin: 3, panic: 0.03, leaveWait: 6, idle: 'in', avoidPen: 35, useSwitch: true, startDelay: [1, 4], hideInView: false, loudStop: 3.4, stillMargin: 2.5, beamPass: 1, passWait: 4 },
  camper: { name: 'Hides all night', react: 0.5, reacq: 0.3, flashDuty: 0, tabletEvery: 1e9, tabletLen: 0, runShare: 0, bumpRun: 0, bumpWalk: 0, bumpAuto: 0, sneakMargin: 3, panic: 0, leaveWait: 6, idle: 'in', avoidPen: 35, useSwitch: false, startDelay: [1, 4], hideInView: false, noJobs: true, loudStop: 3.4, stillMargin: 2.5, beamPass: 0, passWait: 99 },
};

// A real player has no script. This stands where a scripted player's numbers go when a night is opened for a person.
const HUMAN = { name: 'A real player', flashDuty: 0, tabletEvery: 0, beamPass: 0 };

// The world the rules run on. `nav` is data/nav.json, `sight` is data/sight.u8.
// Distances come from `table` (the Round 15 all-pairs table, Node tests only) or from `paths` (src/sim/paths.js, searched on demand:
// what the game ships). `losTable: true` keeps every sight answer in one 65 MB table (fast, for thousands of scripted nights);
// without it a small cache is used (the browser).
function makeWorld({ nav, sight, table = null, paths = null, losTable = false }) {
  const N = nav.N;
  if (!table && !paths) throw new Error('makeWorld needs a distance table or a path search');
  return { nav, N, D: table, paths, losTable, sight, X: Float32Array.from(nav.x), Y: Float32Array.from(nav.y), ROOM: Int8Array.from(nav.room), CAM: Uint8Array.from(nav.cam), MOON: Uint8Array.from(nav.moon),
    IP: Int32Array.from(nav.indptr), IX: Int32Array.from(nav.indices), WT: Float32Array.from(nav.weights), CN: Int32Array.from(nav.cellnode) };
}

const HUNT = { chase: 1, goto: 1, search: 1, hunt: 1, open: 1 };
const FINE = { patrol: 1, snuff: 2, goto: 3, search: 4, hunt: 5, chase: 5, open: 6 };   // trace only
const CNAME = ['statue', 'lamp', 'listener'];

function createSim(W) {
  const { nav, N, D, paths, X, Y, ROOM, CAM, MOON, IP, IX, WT, CN, sight } = W;
  const NXf = nav.NX, RES = nav.res, CELL = nav.cell, cnx = nav.nx, cny = nav.ny;
  // sight answers are kept: in one big table, or in a small direct-mapped cache (same answers either way)
  const losC = W.losTable ? new Int8Array(N * N) : null, LB = 1 << 18, losK = losC ? null : new Int32Array(LB).fill(-1), losV = losC ? null : new Int8Array(LB);
  // walking distance in metres. With path search the answer is read from whichever end already has its row.
  const dist = D ? (a, b) => D[a * N + b] * 0.01 : (a, b) => (!paths.has(a) && paths.has(b) ? paths.row(b)[a] : paths.row(a)[b]) * 0.01;
  const eu = (a, b) => Math.hypot(X[a] - X[b], Y[a] - Y[b]);
  function los(a, b) {
    if (a === b) return true;
    const k = a < b ? a * N + b : b * N + a, h = losC ? 0 : (Math.imul(k, 0x9E3779B1) >>> 14), c = losC ? losC[k] : (losK[h] === k ? losV[h] : 0); if (c) return c === 1;
    const x0 = X[a], y0 = Y[a], dx = X[b] - x0, dy = Y[b] - y0, n = Math.max(2, Math.ceil(Math.hypot(dx, dy) / 0.1));
    let ok = 1;
    for (let i = 1; i < n; i++) { const t = i / n, ix = (x0 + dx * t) / RES | 0, iy = (y0 + dy * t) / RES | 0; if (sight[iy * NXf + ix]) { ok = 2; break; } }
    if (losC) losC[k] = ok; else { losK[h] = k; losV[h] = ok; } return ok === 1;
  }
  let hopW = 0;
  const nextHop = D
    ? function (a, t) { let best = a, bd = 1e9; const tb = t * N; for (let k = IP[a]; k < IP[a + 1]; k++) { const nb = IX[k], d = WT[k] + D[tb + nb] * 0.01; if (d < bd) { bd = d; best = nb; hopW = WT[k]; } } return best; }
    : function (a, t) { let best = a, bd = 1e9; const r = paths.row(t); for (let k = IP[a]; k < IP[a + 1]; k++) { const nb = IX[k], d = WT[k] + r[nb] * 0.01; if (d < bd) { bd = d; best = nb; hopW = WT[k]; } } return best; };
  function nodeAt(x, y) {
    const ci = Math.min(cnx - 1, Math.max(0, x / CELL | 0)), cj = Math.min(cny - 1, Math.max(0, y / CELL | 0));
    let n = CN[cj * cnx + ci]; if (n >= 0) return n;
    let best = -1, bd = 1e9;
    for (let r = 1; r <= 4 && best < 0; r++) for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
      if (i < 0 || j < 0 || i >= cnx || j >= cny) continue; n = CN[j * cnx + i]; if (n < 0) continue;
      const d = (X[n] - x) ** 2 + (Y[n] - y) ** 2; if (d < bd) { bd = d; best = n; }
    }
    return best;
  }
  function advance(ag, target, speed, dt) {
    ag.tgt = target;
    if (ag.node === target) { ag.budget = 0; return true; }
    ag.budget += speed * dt; let guard = 0;
    while (ag.node !== target && guard++ < 24) { const nh = nextHop(ag.node, target); if (ag.budget < hopW) break; ag.budget -= hopW; ag.prev = ag.node; ag.node = nh; }
    if (ag.node === target) { ag.budget = 0; return true; }
    return false;
  }
  function posOf(ag) {          // for the replay: where it is between two points of the graph
    if (ag.tgt === undefined || ag.tgt === ag.node || ag.budget <= 0) return [X[ag.node], Y[ag.node]];
    const nh = nextHop(ag.node, ag.tgt), f = Math.min(1, ag.budget / (hopW || 1));
    return [X[ag.node] + (X[nh] - X[ag.node]) * f, Y[ag.node] + (Y[nh] - Y[ag.node]) * f];
  }

  /* ---------- fixed things on the map ---------- */
  const R = {}; nav.rooms.forEach((r, i) => R[r.id] = i); const NR = nav.rooms.length;
  const roomNodes = nav.rooms.map(() => []); for (let n = 0; n < N; n++) roomNodes[ROOM[n]].push(n);
  const roomAnchor = roomNodes.map(ns => { let sx = 0, sy = 0; for (const n of ns) { sx += X[n]; sy += Y[n]; } sx /= ns.length; sy /= ns.length; let b = ns[0], bd = 1e9; for (const n of ns) { const d = (X[n] - sx) ** 2 + (Y[n] - sy) ** 2; if (d < bd) { bd = d; b = n; } } return b; });
  const hides = nav.hides.map((h, i) => ({ i, code: h.code, node: h.node, kind: h.kind, noisy: h.entry === 'noisy', group: h.group, soft: h.kind === 'soft' || h.kind === 'under', room: R[h.room] }));
  const jobsAll = nav.jobs.map((j, i) => ({ i, code: j.code, node: j.node, secs: j.secs, loud: j.loud, wing: j.wing, room: R[j.room] }));
  const doors = nav.doors.map((d, i) => ({ i, code: d.code, node: d.node, na: d.na, nb: d.nb, ra: ROOM[d.na], rb: ROOM[d.nb], corridor: d.a === 'corridor' || d.b === 'corridor' }));
  const doorSides = []; for (const d of doors) { doorSides.push(d.na, d.nb); }
  const doorAt = new Map(); for (const d of doors) doorAt.set(d.node, d);
  const switchNode = new Int32Array(NR).fill(-1); const roomSwitches = nav.rooms.map(() => []);
  for (const s of nav.switches) { const r = R[s.room]; roomSwitches[r].push(s.node); if (switchNode[r] < 0) switchNode[r] = s.node; }
  const noises = nav.noise.map((n, i) => ({ i, code: n.code, node: n.node, x: n.x, y: n.y, kind: n.kind, reach: n.reach, throwable: n.throw }));
  const nmNear = new Map();
  for (const m of noises) { if (m.kind === 'lure') continue; for (let n = 0; n < N; n++) { if (Math.hypot(X[n] - m.x, Y[n] - m.y) <= 0.9) { if (!nmNear.has(n)) nmNear.set(n, []); nmNear.get(n).push(m.i); } } }
  const ring = nav.creatures.map(c => c.ring.map(id => R[id]));
  const wakeNode = nav.creatures.map(c => c.node);
  const exitNode = nodeAt(30.0, 39.3);
  const WATER = { J4: [R.storage, R.corridor], J12: [R.rest, R.lobby] };
  const LURE = { J2: { who: [2], rooms: [R.staff, R.workshop, R.plant, R.corridor] }, J5: { who: [1, 2], rooms: [R.dock, R.storage, R.corridor] }, J6: { who: [1], rooms: [R.armour, R.corridor] },
    J7: { who: [2], rooms: [R.antiq, R.hall, R.paintings] }, J8: { who: [2], rooms: [R.paintings, R.antiq, R.lobby] } };
  // statue poses per room (it stands like a statue at these), from the map
  const poseNodes = {}; for (const c of nav.creatures) if (c.id === 'statue') { poseNodes[R[c.wake.room]] = [c.node]; }
  if (nav.statue_poses) for (const p of nav.statue_poses) { (poseNodes[R[p.room]] = poseNodes[R[p.room]] || []).push(nodeAt(p.x, p.y)); }

  /* ---------- one night ----------
     openNight() sets a night up and returns it; tick() is one step of it (a quarter of a second).
     tick() with no argument lets the scripted player B play the step: that is the Round 15 simulator, and runNight() below is a loop over it.
     tick(human) takes a real player's step instead (see humanStep): where the body is, how fast it moved, the flashlight, the tablet,
     hiding, fixing, switches, bumps and throws. Everything else in the step is the same code for both. */
  function openNight(cfgIn, B, seed, opt) {
    opt = opt || {}; B = B || HUMAN; const cfg = cfgIn, dt = cfg.dt, pl = cfg.player;
    const rs = rngOf(Math.imul(seed + 1, 2654435761)), rc = rngOf(Math.imul(seed + 7, 40503) ^ 0x9e3779b9), rb = rngOf(Math.imul(seed + 13, 69069) ^ 0x85ebca6b);
    const st = { t: 0 };
    // hiding spots shut tonight: one of each pair, one of the three optional ones
    const hideOpen = new Uint8Array(hides.length).fill(1); const groups = {};
    for (const h of hides) (groups[h.group] = groups[h.group] || []).push(h.i);
    for (const g of Object.keys(groups).sort()) { if (g === 'keep') continue; const a = groups[g]; hideOpen[a[rs() * a.length | 0]] = 0; }
    if (opt.allHides) hideOpen.fill(1);
    const openHides = hides.filter(h => hideOpen[h.i]);
    // wake order
    const order = [0, 1, 2]; for (let i = 2; i > 0; i--) { const j = rs() * (i + 1) | 0;[order[i], order[j]] = [order[j], order[i]]; }
    const only = opt.only || null;
    const C = [0, 1, 2].map(i => ({ graceUntil: -1, i, id: CNAME[i], awake: false, wakeAt: cfg.wakes[order.indexOf(i)], node: wakeNode[i], prev: wakeNode[i], budget: 0, mode: 'dormant', last: wakeNode[i], tMode: 0, ringPos: 0, station: -1, lingerUntil: -1, wNode: -1,
      knowsHide: -1, relief: 0, lit: false, loud: false, ep: null, pressed: false, sees: false, heardAt: -1e9, heardHide: -1, heardSound: null }));
    if (only) for (const c of C) if (!only.includes(c.id)) c.wakeAt = 1e9;
    if (opt.wakeAll) for (const c of C) if (c.wakeAt < 1e9) c.wakeAt = 0;
    const S = C[0], L = C[1], E = C[2];
    // For the report only. A search or a light can reveal a hiding place
    // even when nobody saw the guard get in.
    S.foundHideBy = L.foundHideBy = null;
    // jobs
    const jc = cfg.jobs.count, jobTimes = [];
    for (let i = 0; i < jc; i++) { const span = cfg.night - cfg.jobs.tail - cfg.jobs.first; jobTimes.push(cfg.jobs.first + (jc > 1 ? i * span / (jc - 1) : 0) + (rs() * 2 - 1) * cfg.jobs.jitter); }
    if (cfg.jobs.times) { jobTimes.length = 0; for (const t of cfg.jobs.times) jobTimes.push(t + (rs() * 2 - 1) * cfg.jobs.jitter); }
    const jobs = []; let usedWings = new Set(), lastWing = null; const picked = new Set();
    const F = { dark: false, haze: false, nocam: false, pa: false, mask: false, strobe: false, fire: false, water: null, lure: [null, null, null] };
    function refreshFaults() {
      F.dark = F.haze = F.nocam = F.pa = F.mask = F.strobe = F.fire = false; F.water = null; F.lure = [null, null, null];
      if (!cfg.faults) return;
      for (const j of jobs) { if (j.fixedAt >= 0) continue; const c = j.code;
        if (c === 'J1') F.dark = true; if (c === 'J3') F.haze = true; if (c === 'J11') F.nocam = true; if (c === 'J9') F.pa = true; if (c === 'J2' || c === 'J8') F.mask = true;
        if (c === 'J6') F.strobe = true; if (c === 'J10') F.fire = true; if (WATER[c]) F.water = (F.water || []).concat(WATER[c]);
        if (LURE[c]) for (const w of LURE[c].who) F.lure[w] = LURE[c].rooms; }
    }
    const roomLit = new Uint8Array(NR), litUntil = new Float64Array(NR), coolUntil = new Float64Array(NR);
    function lightOn(r, sn) { roomLit[r] = 1; litUntil[r] = st.t + cfg.lights.hold; M.lightsOn++; ev.push({ node: sn, r: cfg.noise.sw, loud: false, byPlayer: true, hide: -1, what: 'switch' }); log('light', { room: nav.rooms[r].id }); }
    const tell = (type, o) => { if (told) told.push(Object.assign({ type }, o || {})); };   // for the game only: never part of a night's record
    const roomLitEff = r => roomLit[r] === 1 && !F.dark;
    const P = { node: nav.start.node, prev: nav.start.node, budget: 0, mode: 'still', flash: false, tablet: false, statueHold: null, aim: -1, fx: 0, fy: -1, hidden: -1, entering: 0, exiting: 0, wantHide: -1, wantFix: -1, target: nav.start.node, fixing: -1, moved: false, hideIdx: -1 };
    const bs = { aw: [false, false, false], awSince: [0, 0, 0], bel: [null, null, null], losSince: [-1, -1, -1], flashOn: rb() < B.flashDuty, flashBlock: 0, nextTablet: 5 + rb() * B.tabletEvery, tabletUntil: -1,
      sting: [-1, -1, -1], via: -1, viaT: -1e9, esc: null, escT: -1e9, hadHigh: false, panicUntil: -1, hideT0: 0, clearSince: -1, tripRun: false, jobSeen: -1, startAt: 0, waitSince: -1, idleHide: -1, act: 'idle', off: -1, offT: -1e9, loudWait: -1e9, losEnd: [-1e9, -1e9, -1e9], acq: [-1e9, -1e9, -1e9], holdT: -1e9, closing: [-1e9, -1e9, -1e9], dPrev: [1e9, 1e9, 1e9], doorWait: 0, cueT: [-1e9, -1e9, -1e9], eWait: -1, blockT: -1, passOn: false, stuck: 0 };
    const M = { win: false, alive: true, caughtBy: null, tCatch: -1, catchNode: -1, catchMode: null, catchWhile: null, warn: -1, others: 0, jobsFixed: 0, jobsBroken: 0, fixDelay: [], time: { hide: 0, fix: 0, flee: 0, avoid: 0, travel: 0, idle: 0 },
      tension: 0, dead: 0, hides: 0, forcedHides: 0, chases: [0, 0, 0], closeCalls: 0, bumps: 0, lightsOn: 0, snuffs: 0, runTime: 0, flashTime: 0, steps: 0, endT: 0, reason: '', pile2: 0, pile3: 0, quietMax: 0, firstMeet: -1, faultsAtEnd: [], hunt2: 0 };
    const events = opt.trace ? [] : null, frames = opt.trace ? [] : null;
    const wish = opt.wish ? { target: nav.start.node, mode: 'still', flash: false, tablet: false, aim: -1, hide: -1, fix: -1, sw: -1, leave: false, act: 'idle' } : null;   // see tick
    let told = opt.tell ? [] : null;      // with opt.tell: what happened in this step, for the game's drawing and sound (see tick)
    const log = (type, o) => { if (events) events.push(Object.assign({ t: +st.t.toFixed(2), type }, o || {})); if (told) told.push(Object.assign({ type }, o || {})); };
    let ev = [];           // sounds made during this step
    // Keep the origin with the exact event, even when several objects fall
    // in one step. Don't change the events read by audio or replay traces.
    const origin = new WeakMap();
    function soundFrom(code, sound) { origin.set(sound, code); ev.push(sound); }
    let exitPhase = false, done = false, quietT = 0;
    let sweepArmour = false;

    function hopOf(ag) {
      if (ag.hop !== undefined) return ag.hop;                // a real body: the link it stands on, found from its own place (humanStep)
      if (ag.tgt === undefined || ag.tgt === ag.node || ag.budget <= 0) return null; const nh = nextHop(ag.node, ag.tgt); return [nh, hopW, Math.min(ag.budget, hopW)]; }
    function sync() {                      // true distances, counting the part of a step each has already taken
      const hp = hopOf(P); P.px = hp ? X[P.node] + (X[hp[0]] - X[P.node]) * hp[2] / hp[1] : X[P.node]; P.py = hp ? Y[P.node] + (Y[hp[0]] - Y[P.node]) * hp[2] / hp[1] : Y[P.node];
      if (P.human) { P.px = P.hx; P.py = P.hy; }            // a real body is where it is, not on a point of the graph
      for (const c of C) {
        const hc = hopOf(c); c.px = hc ? X[c.node] + (X[hc[0]] - X[c.node]) * hc[2] / hc[1] : X[c.node]; c.py = hc ? Y[c.node] + (Y[hc[0]] - Y[c.node]) * hc[2] / hc[1] : Y[c.node];
        c.eP = Math.hypot(c.px - P.px, c.py - P.py);
        let d;
        if (!hc && !hp) d = dist(c.node, P.node);
        else if (hc && hp && ((hc[0] === hp[0] && c.node === P.node) || (hc[0] === P.node && hp[0] === c.node))) d = c.eP;      // on the same link
        else { d = 1e9; const ca = hc ? [c.node, hc[2], hc[0], hc[1] - hc[2]] : [c.node, 0], pa = hp ? [P.node, hp[2], hp[0], hp[1] - hp[2]] : [P.node, 0];
          for (let i = 0; i < ca.length; i += 2) for (let j = 0; j < pa.length; j += 2) { const v = ca[i + 1] + pa[j + 1] + dist(ca[i], pa[j]); if (v < d) d = v; } }
        c.dP = Math.max(d, c.eP);
      }
    }
    const playerLit = () => P.flash || P.tablet || roomLitEff(ROOM[P.node]) || MOON[P.node] === 1;
    function beamOn(c) {
      if (!P.flash || P.hidden >= 0) return false;
      // A body with a place of its own (the game's): the beam goes from where the body is to where the creature is, the way the
      // flashlight really points. What the player sees lit is what counts as lit; a scripted head's "I hold it on that one" lights nothing.
      const own = P.own === true, dx = own ? c.px - P.hx : X[c.node] - X[P.node], dy = own ? c.py - P.hy : Y[c.node] - Y[P.node], e = Math.hypot(dx, dy);
      if (e > cfg.flash.range || !(own ? clearLine(P.hx, P.hy, c.px, c.py) : los(c.node, P.node))) return false;
      if (P.aim === c.i && !own) return true;
      if (e < 0.01) return true;
      if (P.fup != null) {      // a beam held in a hand (a headset): its rise counts too. It is on a creature if some height of the creature's body is in the cone.
        const along = dx * P.fx + dy * P.fy, up = Math.min(P.ftall?.[c.i] ?? 0, Math.max(0, P.fh + P.fup * along)) - P.fh;
        return (along + up * P.fup) / (Math.hypot(e, up) * Math.hypot(1, P.fup)) >= Math.cos(cfg.flash.half * Math.PI / 180);
      }
      return (dx * P.fx + dy * P.fy) / e >= Math.cos(cfg.flash.half * Math.PI / 180);
    }
    function startEp(c, byPlayer) { c.ep = { t0: st.t, min: c.dP, player: !!byPlayer }; if (byPlayer) { M.chases[c.i]++; log('hunt', { who: c.id });
      if (cfg.solo > 0) for (const o of C) if (o !== c && o.awake && o.mode === 'patrol' && o.dP <= cfg.soloR && rc() < cfg.solo) { o.station = -1; o.pressed = false; } if (cfg.sting > 0 && c.dP <= cfg.sting * (F.pa ? cfg.noise.paMusic : 1)) bs.sting[c.i] = st.t + 4; } }
    function endEp(c) { if (c.ep) { if (c.ep.player && c.ep.min <= 4) M.closeCalls++; c.ep = null; } c.mode = 'patrol'; c.relief = st.t + cfg.relief; c.station = -1; c.wNode = -1; c.loud = false; log('giveup', { who: c.id }); }
    function randomNear(center, radius) {
      for (let k = 0; k < 8; k++) { const a = rc() * 6.2832, r = radius * Math.sqrt(rc()); const n = nodeAt(X[center] + Math.cos(a) * r, Y[center] + Math.sin(a) * r); if (n >= 0 && dist(center, n) <= radius * 1.6 + 0.5) return n; }
      return center;
    }
    function wanderStep(c, center, radius, speed) { if (c.wNode < 0 || c.node === c.wNode) c.wNode = randomNear(center, radius); advance(c, c.wNode, speed, dt); }
    function pickStation(c) {
      const rg = F.lure[c.i] || ring[c.i]; let r;
      const busy = C.some(o => o !== c && o.awake && ((HUNT[o.mode] && o.ep && o.ep.player) || (o.pressed && o.station >= 0)));
      if (busy && cfg.solo > 0 && c.dP <= cfg.soloR && rc() < cfg.solo) { let bd = -1; r = rg[0]; for (const q of rg) { const d = dist(roomAnchor[q], P.node); if (d > bd) { bd = d; r = q; } } c.pressed = false; }
      else if (!c.pressed && st.t >= c.relief && !(busy && cfg.solo > 0 && rc() < cfg.solo) && rc() < cfg.pressure) { let bd = 1e9; r = rg[0]; for (const q of rg) { const d = dist(roomAnchor[q], P.node); if (d < bd) { bd = d; r = q; } } c.pressed = true; }
      else { c.ringPos = (c.ringPos + 1) % rg.length; r = rg[c.ringPos]; c.pressed = false; }
      const ns = (c.i === 0 && poseNodes[r] && rc() < 0.7) ? poseNodes[r] : roomNodes[r];
      return ns[rc() * ns.length | 0];
    }
    function finishStop(c) {
      c.station = -1;
      // Once the motion sensor is the last repair, extend one completed
      // Armour stop in the last hour. Never divert a hunt or a cancelled
      // patrol. The west aisle is a landmark, not the guard's location.
      if (c !== S || !sweepArmour || ROOM[c.node] !== R.armour ||
          st.t < cfg.night * 5 / 6 || st.t >= cfg.night || st.t < c.relief) return;
      const aisle = nodeAt(ARMOUR_STOP.x, ARMOUR_STOP.z);
      if (aisle < 0 || ROOM[aisle] !== R.armour || aisle === c.node || C.some(o => o !== c && o.awake &&
          (HUNT[o.mode] || ROOM[o.station] === R.armour || dist(aisle, o.node) <= cfg.music))) return;
      sweepArmour = false;
      c.pressed = true; // reserve this pass, then rejoin the ring
      c.station = aisle;
      c.lingerUntil = -1;
    }
    function patrolStep(c, speed, linger) {
      if (c.station < 0) { c.station = pickStation(c); c.lingerUntil = -1; }
      if (c.node === c.station || advance(c, c.station, speed, dt)) {
        if (c.lingerUntil < 0) c.lingerUntil = st.t + linger[0] + rc() * (linger[1] - linger[0]);
        else if (st.t >= c.lingerUntil) finishStop(c);
      }
    }

    /* ---- The Statue: sees you; moves only while no light is on it ---- */
    function statueStep(c) {
      const cs = cfg.statue, r = ROOM[c.node];
      const room = roomLitEff(r), beam = !room && beamOn(c);
      let lit = room || beam;
      if (F.strobe && r === R.armour && (st.t % 1.2) < 0.6) lit = true;
      c.lit = lit;
      // Only confirm the light that actually stopped this step. A beam
      // can reach through an open arch. A wall switch isn't a detector
      // for a figure behind the urn or in another room, nor is a strobe.
      if (beam) P.statueHold = 'beam';
      else if (room && P.hidden < 0 && ROOM[P.node] === r &&
          (P.own ? clearLine(P.hx, P.hy, c.px, c.py) : los(c.node, P.node))) P.statueHold = 'room';
      let see = false;
      if (P.hidden < 0) { const e = c.eP; if (e <= (playerLit() ? cs.seeLit : cs.seeDark) && los(c.node, P.node)) see = true; }
      c.sees = see;
      if (c.knowsHide >= 0 && P.hidden !== c.knowsHide) c.knowsHide = -1;
      if (see) { if (!HUNT[c.mode]) startEp(c, true); c.mode = 'chase'; c.last = P.node; }
      else if (c.mode === 'chase') c.mode = 'goto';
      if (c.knowsHide >= 0) { if (!HUNT[c.mode]) startEp(c, true); c.mode = 'open'; c.last = hides[c.knowsHide].node; }
      else if (c.mode === 'open') c.mode = 'goto';
      if (lit) return;                    // frozen in mid-stride: it keeps the half step it had
      switch (c.mode) {
        case 'chase': advance(c, P.node, cs.chase, dt); break;
        case 'open': advance(c, c.last, cs.chase, dt); break;
        case 'goto': if (advance(c, c.last, cs.chase, dt)) { c.mode = 'search'; c.tMode = st.t; c.wNode = -1; } break;
        case 'search':
          if (st.t - c.tMode >= cs.search) { endEp(c); break; }
          if (P.hidden >= 0 && hides[P.hidden].soft && st.t - c.tMode >= cs.softFind && dist(c.last, hides[P.hidden].node) <= cs.softRange) {
            c.knowsHide = P.hidden; c.foundHideBy = 'search';
            log('found', { who: c.id, hide: hides[P.hidden].code }); break;
          }
          wanderStep(c, c.last, 6, cs.patrol * 1.5); break;
        case 'patrol': patrolStep(c, cs.patrol, cs.linger); break;
      }
    }
    /* ---- The Lamplighter: hunts light; sees a dark player only inside its own lamp ---- */
    // A real player and a moving hunter need the same endpoints for
    // distance and sight. Visit every sight cell crossed for a positive
    // interval, so a thin corner cannot fall between two samples.
    function lampLine(x, y, x1, y1) {
      const dx = x1 - x, dy = y1 - y;
      if (!dx && !dy) return true;
      const sx = Math.sign(dx), sy = Math.sign(dy);
      let i = Math.floor(x / RES), j = Math.floor(y / RES), t = 0;
      while (t < 1) {
        const u = dx ? ((sx > 0 ? i + 1 : i) * RES - x) / dx : Infinity;
        const v = dy ? ((sy > 0 ? j + 1 : j) * RES - y) / dy : Infinity;
        const end = Math.min(u, v, 1);
        // Ignore zero-length touches and roundoff at a grid vertex.
        if (end - t > 1e-12 && sight[j * NXf + i]) return false;
        if (u <= v) i += sx;
        if (v <= u) j += sy;
        t = end;
      }
      return true;
    }
    function lampSenses(c) {
      // Keep Round 15 and the node-driven ghost on their original rays.
      const e = c.eP, l = e <= 45 && (P.own ? lampLine(c.px, c.py, P.px, P.py) : los(c.node, P.node));
      if (P.flash && ((l && e <= cfg.lamp.seeFlash) || c.dP <= cfg.lamp.glow)) return 'flashlight';
      if (P.tablet && l && e <= cfg.lamp.seeTablet) return 'tablet';
      if (l && e <= cfg.lamp.lampR) return 'glow';
      if (l && roomLitEff(ROOM[P.node]) && ROOM[c.node] === ROOM[P.node]) return 'room';
      return null;
    }
    function lampStep(c) {
      const cl = cfg.lamp; let sight = null;
      if (P.hidden >= 0) {
        if (c.knowsHide < 0 && (P.flash || P.tablet) && c.eP <= cl.seeTablet && los(c.node, P.node)) {
          // Only the first sighting counts. Closing the tablet or switching
          // lights after this point doesn't make the hunter forget.
          c.knowsHide = P.hidden;
          c.foundHideBy = P.flash ? (P.tablet ? 'both' : 'flashlight') : 'tablet';
          log('found', { who: c.id, hide: hides[P.hidden].code, how: c.foundHideBy });
        }
      } else sight = lampSenses(c);
      c.sees = !!sight;
      if (c.knowsHide >= 0 && P.hidden !== c.knowsHide) c.knowsHide = -1;
      if (c.sees) {
        // A lit room can reveal the guard well beyond the bulb. Remember
        // the first sighting, not each closer look on the way to contact.
        if (!HUNT[c.mode]) {
          startEp(c, true);
          c.ep.firstLight = sight;
        }
        c.mode = 'chase'; c.last = P.node;
      }
      else if (c.mode === 'chase') c.mode = 'goto';
      if (c.knowsHide >= 0) { if (!HUNT[c.mode]) startEp(c, true); c.mode = 'open'; c.last = hides[c.knowsHide].node; }
      else if (c.mode === 'open') c.mode = 'goto';
      switch (c.mode) {
        case 'chase': advance(c, P.node, cl.chase, dt); break;
        case 'open': advance(c, c.last, cl.chase, dt); break;
        case 'goto': if (advance(c, c.last, cl.chase, dt)) { c.mode = 'search'; c.tMode = st.t; c.wNode = -1; } break;
        case 'search': if (st.t - c.tMode >= cl.search) endEp(c); else wanderStep(c, c.last, 6, cl.patrol * 1.3); break;
        case 'snuff':
          if (!roomLitEff(c.snuffRoom)) { c.mode = 'patrol'; c.station = -1; break; }
          if (advance(c, c.snuffNode, cl.patrol * 1.5, dt)) { c.tSnuff += dt; if (c.tSnuff >= cl.snuff) { roomLit[c.snuffRoom] = 0; coolUntil[c.snuffRoom] = st.t + cfg.lights.cool; M.snuffs++; log('snuff', { room: nav.rooms[c.snuffRoom].id }); c.mode = 'patrol'; c.station = -1; } }
          break;
        case 'patrol': {
          let lr = -1, bd = 1e9; for (let r = 0; r < NR; r++) if (roomLitEff(r)) { const d = dist(c.node, switchNode[r]); if (d < bd) { bd = d; lr = r; } }
          if (lr >= 0) { c.mode = 'snuff'; c.snuffRoom = lr; c.snuffNode = switchNode[lr]; c.tSnuff = 0; break; }
          patrolStep(c, cl.patrol, cl.linger); break; }
      }
    }
    /* ---- The Listener: blind; goes to where the last sound came from ---- */
    function listenerStep(c) {
      const ce = cfg.listener; let best = null, bsc = -1e9;
      const hk = (F.mask ? cfg.noise.maskHear : 1) * (F.pa ? cfg.noise.paHear : 1);
      for (const e of ev) { const m = e.r * hk - (e.self ? c.dP : dist(c.node, e.node)); if (m < 0) continue; const sc = m + (e.loud ? 100 : 0); if (sc > bsc) { bsc = sc; best = e; } }
      if (best) {
        if (best.byPlayer) {
          c.heardAt = st.t; c.heardHide = best.hide;
          c.heardSound = best.hide >= 0 ? 'hide' : origin.get(best) ?? best.what ?? null;
        }
        if (events && (!c.lastHeardLog || st.t - c.lastHeardLog >= 1)) { c.lastHeardLog = st.t; log('heard', { what: best.what || (best.loud ? 'loud' : 'faint'), r: +(best.r * hk).toFixed(1), from: +(best.self ? c.dP : dist(c.node, best.node)).toFixed(1) }); }
        if (!HUNT[c.mode]) startEp(c, best.byPlayer); else if (best.byPlayer && c.ep && !c.ep.player) { c.ep.player = true; M.chases[c.i]++;
          // R441 (the lead, Dec 20, 2026): a search for some other sound (a thrown thing) that turns to the guard is a hunt of the
          // guard from here on, and the game is told so once, as it is of a hunt that starts from patrol: the hunt, and the sting if
          // the guard is within the sting's range (startEp's own test, before this step's move). For the game only (tell): the
          // night's record, the scripted player's senses (bs.sting), the episode and every clock are as they were.
          tell('hunt', { who: c.id }); if (cfg.sting > 0 && c.dP <= cfg.sting * (F.pa ? cfg.noise.paMusic : 1)) tell('sting', { who: c.id }); }
        const wasLoud = c.mode === 'hunt' && c.loud;
        c.mode = 'hunt'; c.loud = (best.loud && !best.steady) || wasLoud;
        c.last = best.loud ? best.node : randomNear(best.node, Math.min(3, 0.15 * dist(c.node, best.node)));
        if (best.hide >= 0) c.last = hides[best.hide].node;
      }
      switch (c.mode) {
        case 'hunt': if (advance(c, c.last, c.loud ? ce.charge : ce.investigate, dt)) { c.mode = 'search'; c.tMode = st.t; c.loud = false; c.wNode = -1; } break;
        case 'search': if (st.t - c.tMode >= ce.search) endEp(c); else wanderStep(c, c.last, ce.sweep, ce.searchSpeed); break;
        case 'patrol': patrolStep(c, ce.patrol, ce.linger); break;
      }
    }

    /* ---- the player's body ---- */
    function noiseR(mode, node) {          // how far off the Listener hears a step taken here
      const ce = cfg.listener; let r = mode === 'run' ? ce.hearRun : mode === 'walk' ? ce.hearWalk : mode === 'sneak' ? ce.hearSneak : 0;
      if (mode !== 'run' && F.water && F.water.includes(ROOM[node])) r *= cfg.noise.water;
      return r;
    }
    function stepNoise(foot) {
      // Use the actual footprint, not the nearest graph node (or the
      // entrance the player is moving into). A close sprint still causes
      // a charge. Glass, a thrown object and the cloth are separate sounds.
      const muffled = foot && onHallRunner(foot.x, foot.y);
      const r = noiseR(P.mode, P.node);
      const reach = muffled ? Math.min(r * 0.25, cfg.listener.hearSneak) : r;
      ev.push({ node: P.node, r: reach, loud: P.mode === 'run', byPlayer: true, hide: -1, what: P.mode, self: true,
        ...(muffled && { muffled: true }) });
    }
    function finishEnter() {
      const idx = P.hideIdx, h = hides[idx]; P.hidden = idx; M.hides++; bs.hideT0 = st.t; bs.clearSince = -1;
      S.foundHideBy = L.foundHideBy = null;
      if (L.ep) L.ep.leftCover = null;
      let forced = false; for (const c of C) if (c.awake && c.dP <= 20) forced = true; if (forced) M.forcedHides++;
      ev.push({ node: h.node, r: h.noisy ? cfg.noise.hideEntry : cfg.listener.hearSneak, loud: false, byPlayer: true, hide: idx });
      if (S.awake && eu(S.node, h.node) <= (playerLit() ? cfg.statue.seeLit : cfg.statue.seeDark) && los(S.node, h.node)) {
        S.knowsHide = idx; S.foundHideBy = 'sight';
        log('found', { who: 'statue', hide: h.code, how: 'saw you get in' });
      }
      if (L.awake && L.sees) {
        L.knowsHide = idx; L.foundHideBy = 'sight';
        log('found', { who: 'lamp', hide: h.code, how: 'saw you get in' });
      }
      log('hide', { hide: h.code, forced });
    }
    function finishExit() {
      // Report the giveaway even if the guard makes it outside. It is
      // history, not sight: only this pursuit remembers it, until the
      // next hide or endEp. Never keep the hiding place marked as known.
      if (L.ep && L.knowsHide === P.hidden) L.ep.leftCover = L.foundHideBy;
      P.hidden = -1; S.foundHideBy = L.foundHideBy = null;
      log('unhide', {});
    }
    function workOn() {                    // one step of work on the fault in hand
      const j = jobs[P.fixing];
      if (j.loud) soundFrom(j.code, { node: P.node, r: cfg.noise.fixLoud, loud: true, steady: true, byPlayer: true, hide: -1, what: 'loud job', self: true });
      j.prog += dt;
      if (j.prog >= j.secs) {
        j.fixedAt = st.t; M.jobsFixed++; M.fixDelay.push(st.t - j.brokeAt);
        if (P.own && j.code === 'J6' && M.jobsFixed === jobTimes.length) sweepArmour = true;
        P.fixing = -1; P.wantFix = -1; refreshFaults(); log('fixed', { job: j.code });
      }
    }
    function knock(m, x) {
      const node = x === undefined ? m.node : nodeNear(x, m.y, m.node);
      soundFrom(m.code, { node, r: cfg.noise[m.reach], loud: true, byPlayer: true, hide: -1 });
      M.bumps++;
      log('bump', x === undefined ? { what: m.code } : { what: m.code, x });
    }
    function bang(d) { fireDone[d.i] = st.t + 3; soundFrom('door', { node: d.node, r: cfg.noise.fireDoor, loud: true, byPlayer: true, hide: -1 }); log('bang', { door: d.code }); }
    function playerStep() {
      P.moved = false;
      if (P.entering > 0) { P.entering -= dt; if (P.entering <= 0) finishEnter(); return; }
      if (P.exiting > 0) { P.exiting -= dt; if (P.exiting <= 0) finishExit(); return; }
      if (P.hidden >= 0) return;
      if (P.fixing >= 0) { workOn(); return; }
      const sp = P.mode === 'run' ? pl.run : P.mode === 'walk' ? pl.walk : P.mode === 'sneak' ? pl.sneak : 0;
      if (sp > 0 && P.node !== P.target) {
        const before = P.node; advance(P, P.target, sp, dt); P.moved = true; if (P.mode === 'run') M.runTime += dt;
        if (P.node !== before) {
          const dx = X[P.node] - X[before], dy = Y[P.node] - Y[before], e = Math.hypot(dx, dy) || 1; P.fx = dx / e; P.fy = dy / e;
          const nm = nmNear.get(P.node);
          if (nm) for (const mi of nm) { const m = noises[mi]; if (nmDone[mi] > st.t) continue; nmDone[mi] = st.t + (m.kind === 'shatter' ? 1e9 : 6);
            const p = m.kind === 'auto' ? (P.mode === 'sneak' ? B.bumpAuto * 0.3 : B.bumpAuto) : (P.mode === 'run' ? B.bumpRun : P.mode === 'walk' ? B.bumpWalk : B.bumpWalk * 0.25);
            if (rb() < p) knock(m); }
          if (F.fire) { const d = doorAt.get(P.node); if (d && d.corridor && fireDone[d.i] < st.t) bang(d); }
        }
        stepNoise();
      } else P.budget = 0;
      if (P.wantHide >= 0 && P.node === hides[P.wantHide].node) { P.hideIdx = P.wantHide; P.wantHide = -1; P.entering = pl.hideEnter; P.aim = -1; return; }
      if (P.wantFix >= 0 && jobs[P.wantFix].fixedAt < 0 && P.node === jobs[P.wantFix].node) { P.fixing = P.wantFix; }
    }
    const nmDone = new Float64Array(noises.length), fireDone = new Float64Array(doors.length);

    /* ---- a real player's step ----
       h = { x, y,            where the body stands, in map metres (the map's y is the world's z)
             node, along,     (tests only) a scripted body replayed by hand: the point of the graph it is at and [the point it is walking
                              to, how far it has got along the link]. The caller then answers for reach, and the fire doors bang as they do
                              for a scripted body. Left out, the nearest point is found and the body is simply where it is
             fx, fy,          which way the flashlight points on the map (any length)
             fup, fh, ftall,  only for a flashlight held in a hand and not carried with the view: its rise for each metre along the map,
                              the height it is held at (m), and how tall each creature is (m, in the order statue, lamp, listener).
                              Left out, the beam is tested on the map alone, as the balanced rules do
             pace,            'still', 'sneak', 'walk' or 'run': the loudest way the feet moved since the last step
             flash, tablet,   on or off
             hide,            the hiding spot to get into (its place in nav.hides), or -1
             leave,           true to get out of the hiding spot
             fix,             the fault worked on in this step (its place in tonight's `jobs`), or -1
             sw,              a light switch pressed in this step (its place in nav.switches), or -1
             bumps,           noise makers the body knocked in this step (places in nav.noise)
             throws,          things thrown that landed in this step: { i, x, y } (i: the noise maker they were taken from)
             lures }          lures set going by hand in this step (places in nav.noise)
       Every field but x and y may be left out. The rules check what they are told: a shut hiding spot, a fault out of reach
       or a switch across the room does nothing. Reach and the lures' numbers are `hand` in config/rules.json. */
    const lureUntil = new Float64Array(noises.length).fill(-1), lureRest = new Float64Array(noises.length).fill(-1);
    function clearLine(x0, y0, x1, y1) {
      const dx = x1 - x0, dy = y1 - y0, n = Math.max(2, Math.ceil(Math.hypot(dx, dy) / 0.1));
      for (let i = 1; i < n; i++) { const t = i / n, ix = (x0 + dx * t) / RES | 0, iy = (y0 + dy * t) / RES | 0; if (sight[iy * NXf + ix]) return false; }
      return true;
    }
    function nodeNear(x, y, from) {        // the point of the graph a real body stands at: its own square's, or the nearest it has a clear line to
      const ci = Math.min(cnx - 1, Math.max(0, x / CELL | 0)), cj = Math.min(cny - 1, Math.max(0, y / CELL | 0));
      let best = -1, bd = 1e9;
      for (let r = 0; r <= 3 && best < 0; r++) for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
        if (i < 0 || j < 0 || i >= cnx || j >= cny || Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r) continue;
        const n = CN[j * cnx + i]; if (n < 0) continue;
        const d = (X[n] - x) ** 2 + (Y[n] - y) ** 2; if (d < bd && clearLine(x, y, X[n], Y[n])) { bd = d; best = n; }
      }
      return best < 0 ? from : best;
    }
    // What the body threw that has come down since the last step (throws: [{ i, x, y }], or none): the noise where it came down
    // and the night's line of it. humanStep() tells each one once, at the step it is given, whatever the body is doing: free,
    // in a hiding spot, or on its way into or out of one (R595). Before, one given while the body was not free was never told.
    function landed(throws) {
      if (throws) for (const th of throws) { const m = noises[th.i]; if (!m || !m.throwable) continue; const tn = nodeNear(th.x, th.y, -1); if (tn < 0) continue;
        ev.push({ node: tn, r: cfg.noise[m.reach], loud: true, byPlayer: false, hide: -1, what: 'thrown' }); log('thrown', { what: m.code, x: +th.x.toFixed(2), y: +th.y.toFixed(2) }); }
    }
    function humanStep(h) {
      const scripted = h.node >= 0, inReach = (x, y, n) => scripted || (Math.hypot(X[n] - x, Y[n] - y) <= cfg.hand.reach && clearLine(x, y, X[n], Y[n]));
      P.human = true; P.moved = false; P.aim = -1; P.wantHide = -1; P.wantFix = -1;
      P.flash = !!h.flash; P.tablet = !!h.tablet;
      const fl = Math.hypot(h.fx || 0, h.fy || 0); if (fl > 1e-6) { P.fx = h.fx / fl; P.fy = h.fy / fl; }
      P.fup = h.fup ?? null; P.fh = h.fh ?? 0; P.ftall = h.ftall ?? null;
      // things set going earlier keep sounding whatever the body is doing
      for (let i = 0; i < noises.length; i++) if (lureUntil[i] > st.t) ev.push({ node: noises[i].node, r: cfg.noise[noises[i].reach], loud: true, steady: true, byPlayer: false, hide: -1, what: 'lure' });
      if (P.entering > 0 || P.exiting > 0 || P.hidden >= 0) landed(h.throws);   // in a hiding spot, or on the way into or out of one: each of the lines below returns
      if (P.entering > 0) { P.mode = 'still'; bs.act = 'hide'; P.entering -= dt; if (P.entering <= 0) finishEnter(); return; }
      if (P.hidden >= 0 && P.exiting <= 0 && h.leave) leaveHide();
      if (P.exiting > 0) { P.mode = 'still'; bs.act = 'hide'; P.exiting -= dt; if (P.exiting <= 0) finishExit(); return; }
      if (P.hidden >= 0) { P.mode = 'still'; bs.act = 'hide'; return; }
      // where the body is
      const before = P.node, n = h.node >= 0 ? h.node : nodeNear(h.x, h.y, P.node);
      if (n !== P.node) { P.prev = P.node; P.node = n; }
      P.hx = h.x; P.hy = h.y; P.tgt = h.along ? h.along[0] : undefined; P.budget = h.along ? h.along[1] : 0;
      // A body with a place of its own is counted part of the way along the link of the graph it stands nearest, as every walker
      // of the rules is, and not at the link's end: the walking distance to it is then the true one, and so is what hears it.
      P.own = !scripted; P.hop = scripted ? undefined : null;
      if (!scripted) {
        const ax = h.x - X[n], ay = h.y - Y[n]; let bd = ax * ax + ay * ay;
        for (let k = IP[n]; k < IP[n + 1]; k++) {
          const m = IX[k], ux = X[m] - X[n], uy = Y[m] - Y[n], l2 = ux * ux + uy * uy; if (l2 < 1e-9) continue;
          const t = Math.min(1, (ax * ux + ay * uy) / l2); if (t <= 0) continue;
          const d = (ax - ux * t) ** 2 + (ay - uy * t) ** 2; if (d < bd - 1e-12) { bd = d; P.hop = [m, WT[k], t * WT[k]]; }
        }
      }
      const pace = h.pace === 'run' || h.pace === 'walk' || h.pace === 'sneak' ? h.pace : 'still';
      // a light switch: on if the breaker will take it, off by hand (and then it rests as if it had popped), or only a click
      if (h.sw >= 0 && nav.switches[h.sw] && inReach(h.x, h.y, nav.switches[h.sw].node)) {
        const s = nav.switches[h.sw], r = R[s.room];
        if (roomLit[r]) { roomLit[r] = 0; coolUntil[r] = st.t + cfg.lights.cool; ev.push({ node: s.node, r: cfg.noise.sw, loud: false, byPlayer: true, hide: -1, what: 'switch' }); log('lightout', { room: nav.rooms[r].id, by: 'hand' }); }
        else if (F.dark || st.t < coolUntil[r]) { ev.push({ node: s.node, r: cfg.noise.sw, loud: false, byPlayer: true, hide: -1, what: 'switch' }); tell('click', { room: nav.rooms[r].id, why: F.dark ? 'breaker' : 'resting' }); }
        else lightOn(r, s.node);
      }
      // knocked over, thrown, set going
      if (h.bumps) for (const mi of h.bumps) {
        const m = noises[mi];
        if (!m || m.kind === 'lure' || nmDone[mi] > st.t) continue;
        // A fast pass at the far post can be over three metres from the
        // map pin by this tick. The hunter and the spatial cue follow the
        // same first contact, not the player's feet a quarter second later.
        const x = m.code === 'N25' && Number.isFinite(h.ropeX) ? ropeContact(h.ropeX, m.x) : undefined;
        if (!scripted && Math.hypot((x ?? m.x) - h.x, m.y - h.y) > cfg.hand.reach) continue;
        nmDone[mi] = st.t + (m.kind === 'shatter' ? 1e9 : 6);
        knock(m, x);
      }
      landed(h.throws);
      if (h.lures) for (const mi of h.lures) { const m = noises[mi]; if (!m || m.kind !== 'lure' || st.t < lureRest[mi] || Math.hypot(m.x - h.x, m.y - h.y) > cfg.hand.reach) continue;
        const secs = cfg.hand.lure[m.code]; lureUntil[mi] = st.t + secs; lureRest[mi] = st.t + secs + cfg.hand.lureRest;
        ev.push({ node: m.node, r: cfg.noise[m.reach], loud: true, steady: secs > dt, byPlayer: false, hide: -1, what: 'lure' }); log('lure', { what: m.code, secs }); }
      // the corridor fire doors bang when pushed through
      if (scripted) { if (F.fire && P.node !== before) { const d = doorAt.get(P.node); if (d && d.corridor && fireDone[d.i] < st.t) bang(d); } }
      else if (F.fire && ROOM[before] !== ROOM[P.node]) { let bd = 1e9, door = null; for (const d of doors) if ((d.ra === ROOM[before] && d.rb === ROOM[P.node]) || (d.rb === ROOM[before] && d.ra === ROOM[P.node])) { const e = Math.hypot(X[d.node] - h.x, Y[d.node] - h.y); if (e < bd) { bd = e; door = d; } }
        if (door && door.corridor && fireDone[door.i] < st.t) bang(door); }
      // getting into a hiding spot: the body goes to the spot and the feet stop
      if (h.hide >= 0 && hides[h.hide] && hideOpen[h.hide] && inReach(h.x, h.y, hides[h.hide].node)) {
        const hn = hides[h.hide].node; if (hn !== P.node) { P.prev = P.node; P.node = hn; } P.hx = X[hn]; P.hy = Y[hn]; P.tgt = undefined; P.budget = 0; if (P.hop) P.hop = null;
        if (pace !== 'still') { P.mode = pace; P.moved = true; if (pace === 'run') M.runTime += dt; stepNoise(h); }
        P.hideIdx = h.hide; P.entering = pl.hideEnter; P.mode = 'still'; bs.act = 'hide'; P.fixing = -1; return;
      }
      // a fault: worked on only with the feet still and the thing in reach
      P.fixing = -1;
      if (h.fix >= 0 && jobs[h.fix] && jobs[h.fix].fixedAt < 0 && pace === 'still' && inReach(h.x, h.y, jobs[h.fix].node)) { P.fixing = h.fix; P.mode = 'still'; bs.act = 'fix'; workOn(); return; }
      P.mode = pace;
      if (pace !== 'still') { P.moved = true; if (pace === 'run') M.runTime += dt; stepNoise(h); bs.act = 'travel'; } else bs.act = 'idle';
    }

    /* ---- the scripted player's head ---- */
    const speedOf = m => m === 'run' ? pl.run : m === 'walk' ? pl.walk : pl.sneak;
    const quieter = (a, b) => { const o = { still: 0, sneak: 1, walk: 2, run: 3 }; return o[a] <= o[b] ? a : b; };
    function hideOK(h, threats) {
      if (B.hideInView) return true;
      for (const c of threats) {
        if (c.i === 0) { if (h.soft) return false; if (los(c.node, h.node) && eu(c.node, h.node) <= cfg.statue.seeLit) return false; }
        else if (c.i === 1) { if (eu(c.node, h.node) <= cfg.lamp.lampR + 1.5 && los(c.node, h.node)) return false; }
        else { if (h.noisy && dist(c.node, h.node) <= cfg.noise.hideEntry + 1) return false; }
      }
      return true;
    }
    function pickEscape(threats, vP, hold, goal) {
      let best = null, bsc = -1e9;
      const consider = (node, h) => {
        const dP = dist(P.node, node); if (dP > 45 || dP < 0.4 && !h) return;
        const tP = dP / vP + (h ? pl.hideEnter : 0); let margin = 1e9, far = 1e9, cover = true;
        for (const c of threats) {
          const vc = c.i === 0 ? (hold ? 0.4 : cfg.statue.chase) : cfg.lamp.chase;
          const dc = dist(c.node, node); far = Math.min(far, dc);
          { margin = Math.min(margin, (dc - 1.5) / vc - tP); if (eu(c.node, node) <= 30 && los(c.node, node)) cover = false; }
        }
        if (margin < 0.4) return;
        if (h && !hideOK(h, C.filter(c => c.awake && bs.aw[c.i]))) return;
        if (h && !B.hideInView && !hold && margin < 2.5 && threats.some(c => c.mode === 'chase')) return;
        let s = Math.min(margin, 6) + Math.min(far, 25) * 0.25 - dP * 0.12 + (cover ? 3 : 0) + (h ? 7 : 0) + (node === goal ? 2 : 0);
        if (bs.aw[2]) { const de = E.dP, dn = dist(E.node, node); if (de < 14 && dn < de) s -= 6 + (dn < 4 ? 8 : 0); }
        if (s > bsc) { bsc = s; best = { node, hide: h ? h.i : -1 }; }
      };
      for (const n of doorSides) consider(n, null);
      for (const h of openHides) consider(h.node, h);
      if (goal >= 0) consider(goal, null);
      return best;
    }
    function fleeStep(threats) {            // nothing reachable in time: just get further away
      let best = P.node, bd = -1;
      for (let k = IP[P.node]; k < IP[P.node + 1]; k++) { const nb = IX[k]; let m = 1e9; for (const c of threats) m = Math.min(m, dist(c.node, nb)); if (m > bd) { bd = m; best = nb; } }
      return best;
    }
    function planVia(from, goal) {          // which doorway to head for next, giving rooms a wide berth when one of the three is believed to be in them
      const rf = ROOM[from], rg = ROOM[goal]; if (rf === rg && dist(from, goal) < 30) return goal;
      const nd = doors.length, SRC = nd, DST = nd + 1, n = nd + 2, d = new Float64Array(n).fill(1e9), pv = new Int32Array(n).fill(-1), done = new Uint8Array(n);
      const pen = (a, b, r) => { let p = 0; if (B.avoidPen > 0) for (let i = 0; i < 3; i++) { const be = bs.bel[i]; if (!be || st.t - be.t > 25 || ROOM[be.node] !== r) continue; const m = Math.min(dist(be.node, a), dist(be.node, b)); p += B.avoidPen * (m < 12 ? 1 : 0.35); } return p; };
      const nodeOf = k => k === SRC ? from : k === DST ? goal : doors[k].node;
      const roomsOf = k => k === SRC ? [rf] : k === DST ? [rg] : [doors[k].ra, doors[k].rb];
      d[SRC] = 0;
      for (;;) {
        let u = -1, bd = 1e9; for (let k = 0; k < n; k++) if (!done[k] && d[k] < bd) { bd = d[k]; u = k; }
        if (u < 0 || u === DST) break; done[u] = 1; const ru = roomsOf(u), nu = nodeOf(u);
        for (let v = 0; v < n; v++) { if (done[v] || v === SRC) continue; const rv = roomsOf(v); let sh = -1; for (const a of ru) if (rv.includes(a)) sh = a; if (sh < 0) continue;
          const nv = nodeOf(v); let w = dist(nu, nv) + pen(nu, nv, sh); if (F.fire && B.avoidPen > 0 && v < nd && doors[v].corridor) w += 12 + (bs.aw[2] ? 40 : 0);
          if (d[u] + w < d[v]) { d[v] = d[u] + w; pv[v] = u; } }
      }
      let k = DST; if (pv[k] < 0) return goal; while (pv[k] !== SRC && pv[k] >= 0) k = pv[k];
      if (k === DST) return goal;
      const dr = doors[k]; return ROOM[from] === dr.ra ? dr.nb : dr.na;      // step right through it
    }
    function currentJob() { if (B.noJobs) return null; for (const j of jobs) if (j.fixedAt < 0) return j; return null; }
    function nearestHide(pred) { let b = null, bd = 1e9; for (const h of openHides) { if (pred && !pred(h)) continue; const d = dist(P.node, h.node) + (h.soft ? 6 : 0) + (h.noisy ? 4 : 0); if (d < bd) { bd = d; b = h; } } return b; }
    function leaveHide() { P.exiting = pl.hideExit; bs.esc = null; }

    function stepOff() {                    // a few steps off the spot the Listener is coming to, away from the way it is coming
      let best = P.node, bsc = -1e9;
      for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6, n = nodeAt(X[P.node] + 3 * Math.cos(an), Y[P.node] + 3 * Math.sin(an)); if (n < 0) continue;
        const dp = dist(P.node, n); if (dp > 4.6 || dp < 1.5) continue;
        if (dist(E.node, nextHop(P.node, n)) < E.dP - 0.2) continue;
        const sc = dist(E.node, n) + 0.6 * dist(E.last, n) - 0.3 * dp; if (sc > bsc) { bsc = sc; best = n; } }
      return best;
    }
    function musicR(c) { let mr = cfg.music; if (c.i === 2 && F.mask) mr *= cfg.noise.maskMusic; if (F.pa) mr *= cfg.noise.paMusic; return mr; }   // how near (walking distance) this one starts the warning music
    function senses() {
      const b = bs;
      // what the player can tell: the music, the sting when a hunt starts, and its own eyes
      for (const c of C) {
        if (!c.awake) { b.aw[c.i] = false; continue; }
        const d = c.dP, e = c.eP, l = e <= 45 && los(c.node, P.node);
        const mr = musicR(c);
        let seen = false;
        if (l) { if (c.i === 1) seen = true; else if (c.i === 0) seen = e <= 6 || roomLitEff(ROOM[c.node]) || MOON[c.node] === 1 || beamOn(c); else seen = e <= 5 || beamOn(c); }
        if (d <= mr || seen || st.t < b.sting[c.i]) b.cueT[c.i] = st.t;
        const a = st.t - b.cueT[c.i] <= 3;
        if (a) { if (!b.aw[c.i]) { b.awSince[c.i] = st.t; log('aware', { who: c.id, d: +d.toFixed(1), mr: +mr.toFixed(1), seen, sting: st.t < b.sting[c.i] }); if (c.i === 0) { b.passOn = rb() < B.beamPass; b.blockT = -1; b.stuck = 0; } } b.bel[c.i] = { node: c.node, t: st.t }; }
        b.aw[c.i] = a;
        if (l) { if (b.losSince[c.i] < 0) { b.losSince[c.i] = st.t; if (st.t - b.losEnd[c.i] > 1.0) b.acq[c.i] = st.t; } } else { if (b.losSince[c.i] >= 0) b.losEnd[c.i] = st.t; b.losSince[c.i] = -1; }
      }
      if (P.tablet && !F.haze && !F.nocam) for (const c of C) if (c.awake && CAM[c.node]) b.bel[c.i] = { node: c.node, t: st.t };
    }
    function botStep() {
      const b = bs;
      senses();
      if (P.entering > 0 || P.exiting > 0) return;
      const job = currentJob();
      if (job && b.jobSeen !== job.idx) { b.jobSeen = job.idx; b.startAt = st.t + B.startDelay[0] + rb() * (B.startDelay[1] - B.startDelay[0]); b.tripRun = rb() < B.runShare; }
      const hasWork = (job && st.t >= b.startAt) || exitPhase;

      // ---- hidden: sit tight, lights off
      if (P.hidden >= 0) {
        P.flash = false; P.aim = -1; P.mode = 'still'; b.act = 'hide';
        if (B.idle === 'open' && st.t >= b.nextTablet) { b.tabletUntil = st.t + B.tabletLen; b.nextTablet = st.t + B.tabletEvery * (0.7 + 0.6 * rb()); }
        P.tablet = B.idle === 'open' && st.t < b.tabletUntil;
        let near = false; for (const c of C) if (b.aw[c.i]) near = true;
        if (near) b.clearSince = -1; else if (b.clearSince < 0) b.clearSince = st.t;
        const clear = b.clearSince >= 0 && st.t - b.clearSince >= B.leaveWait;
        if (st.t - b.hideT0 >= 3 && clear && (hasWork || B.idle !== 'in')) { if (wish) wish.leave = true; else leaveHide(); }
        return;
      }
      const thr = [], high = [];
      for (const c of C) if (b.aw[c.i] && st.t - b.awSince[c.i] >= B.react) { thr.push(c);
        if (c.i === 2 || !HUNT[c.mode]) continue;
        if (c.i === 0 && roomLitEff(ROOM[c.node]) && !(L.awake && L.mode === 'snuff' && L.snuffRoom === ROOM[c.node]) && c.dP > 3) continue;
        if (c.mode === 'chase' || c.mode === 'open' || dist(c.last, P.node) <= 9) high.push(c); }
      for (const c of C) { const d = c.awake ? c.dP : 1e9; b.closing[c.i] = d < b.dPrev[c.i] - 0.05 ? st.t : b.closing[c.i]; b.dPrev[c.i] = d; }
      // The Listener is never outrun. The answer to it is how quietly you move, and not being on the spot it is coming to.
      let capE = 'run', onSpot = false; const eAw = thr.includes(E);
      if (eAw) {
        const de = E.dP, mg = B.sneakMargin;
        if (de <= noiseR('sneak', P.node) + B.stillMargin) capE = 'still';
        else if (de <= noiseR('walk', P.node) + mg) capE = 'sneak';
        else if (de <= noiseR('run', P.node) + mg) capE = 'walk';
        onSpot = E.mode === 'hunt' && dist(E.last, P.node) <= 2.0;
      }
      // ---- fixing: finish unless something is coming for you
      if (P.fixing >= 0) {
        const j = jobs[P.fixing]; b.act = 'fix'; let stop = high.length > 0 && j.secs - j.prog > 1.0;
        if (stop && b.passOn && high.length === 1 && high[0] === S && b.losSince[0] >= 0 && S.eP <= cfg.flash.range && !(L.awake && b.aw[1])) stop = false;
        if (j.loud && eAw && HUNT[E.mode]) { const eta = E.dP / (E.loud ? cfg.listener.charge : cfg.listener.investigate); if (eta <= B.loudStop && j.secs - j.prog > 0.3) stop = true; }
        if (stop) { P.fixing = -1; b.loudWait = st.t; }
        else { P.mode = 'still'; if (high.includes(S) && b.losSince[0] >= 0) { P.flash = true; P.aim = 0; } return; }
      }
      const goal = exitPhase ? exitNode : (job && st.t >= b.startAt ? job.node : -1);

      if (high.length) {
        b.act = 'flee'; P.wantFix = -1;
        if (!b.hadHigh) { b.hadHigh = true; if (rb() < B.panic) b.panicUntil = st.t + 4; b.escT = -1e9; }
        if (st.t < b.panicUntil) {         // a mistake: bolt for the nearest hiding place, lights and all
          const h = nearestHide(null); P.mode = 'run'; P.aim = -1;
          if (h) { P.target = h.node; P.wantHide = h.i; } else P.target = fleeStep(high);
          return;
        }
        const sH = high.includes(S), lH = high.includes(L);
        const lNear = L.awake && b.bel[1] && st.t - b.bel[1].t < 10 && dist(b.bel[1].node, P.node) < 22;
        const eNear = E.awake && b.bel[2] && st.t - b.bel[2].t < 10 && dist(b.bel[2].node, P.node) < cfg.listener.hearRun;
        P.tablet = false; let hold = false;
        if (sH && !lH) {
          const inView = b.losSince[0] >= 0;
          const can = inView && st.t - b.acq[0] >= B.reacq && S.eP <= cfg.flash.range;
          const want = !lNear || eNear;      // the beam calls the Lamplighter, running calls the Listener: use the one that is not near
          if (want && can) { hold = true; b.holdT = st.t; } else if (want && inView && S.eP <= cfg.flash.range) b.holdT = st.t;
          P.flash = want && (inView || st.t - b.losEnd[0] < 1.0); P.aim = hold ? 0 : -1;
        } else { P.flash = false; P.aim = -1; }
        if (sH && B.useSwitch && !F.dark && !lNear && !roomLit[ROOM[P.node]] && st.t >= coolUntil[ROOM[P.node]] && !(bs.aw[2] && E.dP <= cfg.noise.sw + 2)) { for (const sn of roomSwitches[ROOM[P.node]]) if (dist(sn, P.node) <= 2.0) { if (wish) wish.sw = nav.switches.findIndex(q => q.node === sn); else lightOn(ROOM[P.node], sn); break; } }
        if (hold && !lH && goal >= 0 && b.passOn && !(L.awake && b.aw[1])) {
          if (st.t - b.viaT >= 1.0 || P.node === b.via || b.via < 0) { b.via = planVia(P.node, goal); b.viaT = st.t; }
          const nh = nextHop(P.node, b.via);
          const en = eu(S.node, nh), keep = en <= cfg.flash.range && los(S.node, nh) && en >= 1.3;
          if (keep || en >= 2.2 || en >= S.eP) { b.act = 'travel'; P.target = b.via; P.wantHide = -1; P.wantFix = exitPhase ? -1 : job.idx; let md = quieter('walk', capE); P.mode = md; return; }
          b.stuck += dt; if (b.stuck >= 8) b.passOn = false;
        }
        const mustRun = (sH && !hold && st.t - b.holdT > 1.0 && (S.mode === 'chase' || (S.mode === 'goto' && S.dP < 8))) || (lH && b.losSince[1] >= 0 && L.eP <= cfg.lamp.lampR + 3);
        let mode = mustRun ? 'run' : quieter('walk', capE); if (mode === 'still' && !(hold && !lH)) mode = 'sneak';
        if (st.t - b.escT >= 2.5 || !b.esc || P.node === b.esc.node) { b.esc = pickEscape(high, speedOf(mode === 'still' ? 'sneak' : mode), hold, goal); b.escT = st.t; }
        if (b.esc && b.esc.hide >= 0 && !B.hideInView && dist(P.node, b.esc.node) <= 1.5 && !hideOK(hides[b.esc.hide], C.filter(c => c.awake && bs.aw[c.i]))) { b.esc = pickEscape(high, speedOf(mode), hold, goal); b.escT = st.t; }   // it can see the door: not this one
        if (b.esc) { P.target = b.esc.node; P.wantHide = b.esc.hide; } else { P.target = fleeStep(high); P.wantHide = -1; if (!hold) mode = 'run'; }
        P.mode = mode; return;
      }
      b.hadHigh = false; b.esc = null; P.aim = -1;

      // ---- the Listener is on its way to where you stand: step off the spot, then keep still
      if (onSpot) {
        b.act = 'avoid'; P.wantFix = -1; P.wantHide = -1; P.flash = false; P.tablet = false;
        if (E.dP <= noiseR('sneak', P.node) + 0.4) { P.mode = 'still'; return; }
        if (capE === 'still') capE = 'sneak';
        if (st.t - b.offT >= 1.5 || b.off < 0 || P.node === b.off) { b.off = stepOff(); b.offT = st.t; }
        P.target = b.off; P.mode = quieter(capE, 'walk'); return;
      }
      // ---- something is near but not after you: go dark, go quiet, keep clear
      let cap = capE, retreat = null, hold = false;
      if (thr.length) {
        P.flash = false; P.tablet = false;
        for (const c of thr) {
          if (c.i === 2) continue;
          const d = c.dP, e = c.eP, l = b.losSince[c.i] >= 0;
          const rr = c.i === 0 ? cfg.statue.seeDark + 2 : cfg.lamp.lampR + 2; if ((l && e <= rr + 3) || (d <= rr + 3 && st.t - b.closing[c.i] < 0.6)) retreat = c; else if (d <= rr + 5) hold = true;
        }
      }
      if (goal >= 0 && thr.includes(S) && (retreat === S || hold) && b.losSince[0] >= 0 && S.eP <= cfg.flash.range - 1 && !(L.awake && b.aw[1])) {
        if (b.blockT < 0) b.blockT = st.t;
        if (b.passOn && st.t - b.blockT >= B.passWait) { P.flash = true; P.aim = 0; b.holdT = st.t; if (retreat === S) retreat = null; hold = false; }
      } else if (!thr.includes(S)) { b.blockT = -1; }
      if (retreat) {
        b.act = 'avoid'; P.wantFix = -1;
        if (st.t - b.escT >= 1.0 || !b.esc || P.node === b.esc.node) { b.esc = pickEscape([retreat], pl.walk, false, goal); b.escT = st.t; }
        if (b.esc) { P.target = b.esc.node; P.wantHide = b.esc.hide; } else { P.target = fleeStep([retreat]); P.wantHide = -1; }
        P.mode = quieter(cap, 'walk'); return;
      }
      // ---- nothing pressing: the tablet, the flashlight, and the job
      if (!thr.length) {
        if (st.t >= b.flashBlock) { b.flashBlock = st.t + 8; b.flashOn = rb() < B.flashDuty; }
        if (st.t >= b.nextTablet) { b.tabletUntil = st.t + B.tabletLen; b.nextTablet = st.t + B.tabletEvery * (0.7 + 0.6 * rb()); }
        P.tablet = st.t < b.tabletUntil;
      }
      if (goal >= 0) {
        b.act = thr.length ? 'avoid' : 'travel'; P.wantHide = -1; P.wantFix = exitPhase ? -1 : job.idx;
        if (!thr.length) P.flash = b.flashOn;
        if (st.t - b.viaT >= 1.0 || P.node === b.via || b.via < 0) { b.via = planVia(P.node, goal); b.viaT = st.t; }
        let mode = quieter(cap, b.tripRun ? 'run' : 'walk');
        if (hold) {        // do not walk into its sight: wait for it to move on, but not for ever
          const nh = nextHop(P.node, b.via); let closer = false;
          for (const c of thr) if (c.i !== 2 && dist(c.node, nh) < c.dP) closer = true;
          if (closer) { if (b.waitSince < 0) b.waitSince = st.t; if (st.t - b.waitSince < 10) mode = 'still'; } else b.waitSince = -1;
        } else b.waitSince = -1;
        if (eAw && mode !== 'still') { const de = E.dP; if (de <= noiseR('sneak', P.node) + B.stillMargin + 2.5 && dist(E.node, nextHop(P.node, b.via)) < de) { if (b.eWait < 0) b.eWait = st.t; if (st.t - b.eWait < 15) mode = 'still'; } else b.eWait = -1; } else if (!eAw) b.eWait = -1;
        if (F.fire && eAw && B.avoidPen > 0 && !exitPhase) { const dr = doorAt.get(nextHop(P.node, b.via)) || doorAt.get(b.via); if (dr && dr.corridor && dist(P.node, dr.node) <= 1.6 && st.t - b.doorWait < 20) mode = 'still'; else if (!dr) b.doorWait = st.t; }
        // a loud job with the Listener about: wait for it to go, a few steps back from the job
        if (!exitPhase && job.loud && eAw && dist(P.node, job.node) <= 3 && st.t - b.loudWait < 30 && (HUNT[E.mode] || dist(E.node, job.node) < 10)) { mode = 'still'; P.wantFix = -1; }
        P.target = b.via; P.mode = mode; return;
      }
      // ---- no job: wait
      b.act = thr.length ? 'avoid' : 'idle'; P.wantFix = -1;
      if (B.idle === 'open') { P.mode = 'still'; if (!thr.length) P.flash = b.flashOn; P.wantHide = -1; return; }
      P.flash = false;
      const h = nearestHide(hh => hideOK(hh, thr));
      if (!h) { P.mode = 'still'; return; }
      P.target = h.node; P.mode = quieter(cap, 'walk');
      const wantIn = B.idle === 'in' || thr.length > 0;
      if (wantIn) { let seen = false; if (!B.hideInView) for (const c of C) if (c.awake && c.i !== 2 && b.losSince[c.i] >= 0 && c.eP < 25) seen = true; P.wantHide = seen ? -1 : h.i; if (seen && P.node === h.node) P.mode = 'still'; }
      else P.wantHide = -1;
    }

    /* ---- run the night ---- */
    sync();
    const maxT = cfg.night + (cfg.exit ? 240 : 0); let ji = 0, step = 0;
    // what the building does at the top of a step, before anybody thinks: creatures wake, things break, lights go out
    function opening() {
      st.t = step * dt; ev = []; if (told) told = [];
      for (const c of C) if (!c.awake && st.t >= c.wakeAt) {
        const dW = c.dP === undefined ? dist(c.node, P.node) : c.dP, near = cfg.wakeClear > 0 && dW <= cfg.wakeClear;
        if (near && st.t < c.wakeAt + cfg.wakeWait) continue;                 // nothing wakes on top of you: it waits until you have moved off
        c.awake = true; c.mode = 'patrol'; c.relief = st.t + 10; c.graceUntil = near ? st.t + cfg.wakeTell : -1;   // made to wait too long, it wakes anyway, but takes a few seconds over it
        log('wake', { who: c.id }); }
      while (ji < jobTimes.length && st.t >= jobTimes[ji] && !exitPhase) {
        let cand = jobsAll.filter(j => !picked.has(j.code) && !usedWings.has(j.wing));
        if (!cand.length) { usedWings = new Set([lastWing]); cand = jobsAll.filter(j => !picked.has(j.code) && !usedWings.has(j.wing)); }
        // R274: a night told to break more faults than the wings rule can place (a test's night: the game's own breaks cfg.jobs.count,
        // and with the map's twelve faults in four wings the list cannot be empty before the tenth). Then any fault not yet broken,
        // in the last wing too; and when every fault is broken, no more break. Nothing changes where the list is not empty.
        if (!cand.length) { usedWings = new Set(); cand = jobsAll.filter(j => !picked.has(j.code)); if (!cand.length) { ji = jobTimes.length; break; } }
        let far = cand.filter(j => dist(P.node, j.node) >= cfg.jobs.minWalk); if (!far.length) far = [cand.reduce((a, b) => dist(P.node, a.node) >= dist(P.node, b.node) ? a : b)];
        // Draw once even on retry so later, unseen faults still use their
        // own roll. A known alarm can now be close to the player's new route.
        const draw = far[rs() * far.length | 0];
        const known = opt.retryJobs?.[ji];
        const j = known ? cand.find(job => job.code === known) ?? draw : draw;
        picked.add(j.code); usedWings.add(j.wing); lastWing = j.wing;
        jobs.push({ idx: jobs.length, code: j.code, node: j.node, secs: j.secs, loud: j.loud, brokeAt: st.t, fixedAt: -1, prog: 0, walk: dist(P.node, j.node) }); M.jobsBroken++; refreshFaults(); log('break', { job: j.code, walk: +dist(P.node, j.node).toFixed(1) }); ji++;
      }
      for (let r = 0; r < NR; r++) if (roomLit[r] && st.t >= litUntil[r]) { roomLit[r] = 0; coolUntil[r] = st.t + cfg.lights.cool; log('lightout', { room: nav.rooms[r].id }); }
    }
    // A scripted head with a real body thinks here, and what it wants is left in `wish` for the body's driver. The game calls this
    // right after a step (src/game/session.js), so the body spends the quarter second before the next step doing what was thought
    // for that step: the head thinks, the body acts, the creatures move, in the order the simulator's own player has. Called by
    // nobody, the thinking is done at the top of tick() and the body is one step behind its head.
    let thought = false;
    function think() {
      if (done || !wish || thought) return false;
      opening(); wish.sw = -1; wish.leave = false; botStep();
      wish.target = P.target; wish.mode = P.mode; wish.flash = P.flash; wish.tablet = P.tablet; wish.aim = P.aim; wish.hide = P.wantHide; wish.fix = P.fixing >= 0 ? P.fixing : P.wantFix; wish.act = bs.act;
      thought = true; return true;
    }
    function tick(human) {
      if (done) return false;
      if (human && wish) {
        think(); thought = false;
        humanStep(typeof human === 'function' ? human(wish) : human);      // a function is asked what the body does once the head has thought (tools/ladder.mjs only)
      }
      else { opening(); if (human) { senses(); humanStep(human); } else { botStep(); playerStep(); } }
      sync();
      P.statueHold = null;
      if (S.awake && st.t >= S.graceUntil) statueStep(S);
      if (L.awake && st.t >= L.graceUntil) lampStep(L);
      // The Lamplighter can snuff the room in this very tick.
      if (P.statueHold === 'room' && !roomLitEff(ROOM[S.node])) P.statueHold = null;
      if (E.awake && st.t >= E.graceUntil) listenerStep(E);
      // caught?
      sync();
      for (const c of C) {
        if (!c.awake || st.t < c.graceUntil) continue; const d = c.dP;
        if (c.ep && d < c.ep.min) c.ep.min = d;
        let got = false;
        const fresh = c.i === 2 && HUNT[c.mode] && st.t - c.heardAt <= cfg.listener.memory;       // the Listener only finds what it has just heard
        if (P.hidden >= 0 || P.entering > 0) {
          if (c.i === 2) { if (fresh && d <= (P.hidden >= 0 ? 1.2 : cfg.listener.touch) && (P.entering > 0 || c.heardHide === P.hidden)) got = true; }
          else if (P.hidden >= 0 && c.knowsHide === P.hidden && d <= 1.2 && !(c.i === 0 && c.lit)) got = true;
          else if (P.entering > 0 && HUNT[c.mode] && c.sees && d <= cfg.catchR + 0.5 && !(c.i === 0 && c.lit)) got = true;
        }
        else if (c.i === 0) got = !c.lit && c.sees && c.eP <= cfg.catchR && d <= cfg.catchR + 1.2;
        else if (c.i === 1) got = c.sees && c.eP <= cfg.catchR && d <= cfg.catchR + 1.2;
        else got = fresh && c.eP <= cfg.listener.touch && d <= cfg.listener.touch + 1.2;
        if (got) {
          M.alive = false; M.caughtBy = c.id; M.tCatch = st.t; M.catchNode = P.node; M.catchMode = c.mode; M.catchWhile = P.hidden >= 0 ? 'hidden' : P.entering > 0 ? 'getting in' : bs.act;
          M.warn = bs.aw[c.i] ? st.t - bs.awSince[c.i] : 0; M.others = C.filter(o => o !== c && o.awake && HUNT[o.mode] && o.dP <= 20).length;
          M.reason = 'caught'; log('caught', { who: c.id }); done = true; break;
        }
      }
      // the clock
      const a = bs.act, tm = M.time; if (P.hidden >= 0 || P.entering > 0 || P.exiting > 0) tm.hide += dt; else if (P.fixing >= 0) tm.fix += dt; else tm[a === 'fix' ? 'fix' : a] += dt;
      let close = false, near20 = false, nClose = 0, nHunt = 0; for (const c of C) if (c.awake) { const d = c.dP; if (d <= cfg.music) { close = true; nClose++; } if (d <= 20) near20 = true; if (HUNT[c.mode] && c.ep && c.ep.player) nHunt++; }
      if (nClose >= 2) M.pile2 += dt; if (nClose >= 3) M.pile3 += dt; if (nHunt >= 2) M.hunt2 += dt;
      if (close) { quietT = 0; if (M.firstMeet < 0) M.firstMeet = st.t; } else { quietT += dt; if (quietT > M.quietMax) M.quietMax = quietT; }
      if (close) M.tension += dt; if (!near20 && !jobs.some(j => j.fixedAt < 0) && !exitPhase) M.dead += dt; if (P.flash) M.flashTime += dt; M.steps++;
      if (frames && (step % 2 === 0 || done)) { const pp = posOf(P); const f = [+st.t.toFixed(2), +pp[0].toFixed(2), +pp[1].toFixed(2), (P.flash ? 1 : 0) | (P.tablet ? 2 : 0) | (P.hidden >= 0 ? 4 : 0) | (P.mode === 'run' ? 8 : 0) | (P.mode === 'sneak' ? 16 : 0) | (P.fixing >= 0 ? 32 : 0)];
        for (const c of C) { const cp = posOf(c); f.push(+cp[0].toFixed(2), +cp[1].toFixed(2), c.awake ? (c.mode === 'patrol' ? 1 : c.mode === 'snuff' ? 2 : 3) + (c.lit ? 4 : 0) : 0); }
        let lb = 0; for (let r = 0; r < NR; r++) if (roomLitEff(r)) lb |= 1 << r; f.push(lb);
        f.push((bs.aw[0] ? 1 : 0) | (bs.aw[1] ? 2 : 0) | (bs.aw[2] ? 4 : 0));          // which of the three the player has been warned about (trace only)
        for (const c of C) f.push(c.awake ? (FINE[c.mode] || 1) + (c.ep && c.ep.player ? 8 : 0) : 0);
        frames.push(f); }
      if (done) return finish();
      if (!exitPhase && st.t + dt >= cfg.night) {
        const allFixed = ji >= jobTimes.length && jobs.every(j => j.fixedAt >= 0);
        if (!cfg.exit) { M.win = allFixed || !cfg.jobs.mustFix; M.reason = M.win ? 'dawn' : 'jobs left broken'; done = true; }
        else if (allFixed || !cfg.jobs.mustFix) { exitPhase = true; log('doors', {}); }      // otherwise the doors stay chained until the last fault is fixed
      }
      if (exitPhase && P.node === exitNode) { M.win = true; M.reason = 'out the front doors'; done = true; }
      if (st.t >= maxT) { if (!M.reason) M.reason = exitPhase ? 'never reached the doors' : 'jobs left broken'; done = true; }
      if (done) return finish();
      step++; return true;
    }
    function finish() {
    M.endT = st.t; M.jobs = jobs.map(j => j.code); M.faultsAtEnd = jobs.filter(j => j.fixedAt < 0).map(j => j.code); M.shut = hides.filter(h => !hideOpen[h.i]).map(h => h.code); M.order = order.map(i => CNAME[i]);
    for (const c of C) if (c.ep && c.ep.player && c.ep.min <= 4 && M.alive) M.closeCalls++;
    if (opt.trace) { M.events = events; M.frames = frames; }
    return false;
    }
    // The night as the game holds it. `tick` returns false once the night is over; `result` is then the Round 15 record of it.
    return {
      tick, cfg, seed, P, C, F, jobs, jobTimes, hideOpen, openHides, roomLit, litUntil, coolUntil, order, bs, nmDone,
      get t() { return st.t; }, get step() { return step; }, get done() { return done; }, get result() { return M; },
      get sounds() { return ev; }, get told() { return told; }, get exitPhase() { return exitPhase; },
      posOf, roomLitEff, beamOn, playerLit, musicR, wish, think,
      get stingUntil() { return bs.sting; }, get aware() { return bs.aw; },
    };
  }
  function runNight(cfgIn, B, seed, opt) { const n = openNight(cfgIn, B, seed, opt); while (n.tick()); return n.result; }
  return { runNight, openNight, dist, eu, los, nodeAt, nextHop, R, NR, hides, jobsAll, doors, noises, roomNodes, roomAnchor, roomSwitches, switches: nav.switches, exitNode };
}
export { makeWorld, createSim, BASE, SKILLS, merge, rngOf };
