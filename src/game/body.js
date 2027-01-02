import { BODY_DT, RULES_DT, BODY_PER_RULE } from '../core/time.js';
import { overStand } from '../core/donation-stand.js';
import { touchesStand } from '../core/guide-stand.js';
import { onPotteryStand } from '../core/pottery-stands.js';
import { brushDistance, touchesDock, touchesEasel, touchesStorage, ropeContact } from '../core/display-contact.js';
import { HALL_COVER, onHallRunner, WOOL_HEIGHT } from '../core/hall-runner.js';
import { CART_TIP_STEPS } from './knock.js';
import { coverHeading, lightRoom } from './directions.js';
import { WORDS, FIX_BY_HAND, byHandWords, byPartWords, closedCover, coverPrompt, fixWords } from './input.js';
import { CASE_TASK, caseKeyDue, partSeconds, TAP_STEP } from './repair-guide.js';

// The player's body in the 3D game. It steps 60 times a second from an intent (src/game/input.js), walks on the 10 cm free grid,
// and four times a second tells the rules what it did (human(), the argument of the night's tick).
// It decides nothing about the night: whether a switch takes, a hiding spot opens or a fault is fixed is the rules' answer.
//
// nav: data/nav.json, map: data/map.json, free: data/free.u8, sight: data/sight.u8, rules: config/rules.json
// The hold (the lead's ruling of Dec 11, 8:46 PM MT): a thing has to be looked at to be taken. Once the use key holds a fault, an
// intent that says `keep` (the keyboard and mouse, the scripted player) keeps that hold while the key is down and the feet stand
// still in reach, wherever the view points: the view is free to go back to the Statue. An intent without it (a headset, whose beam
// is in the hand and not tied to the view) holds a fault only while the view is on it, as before. No rule is in this: the rules
// are told "this fault is being fixed" (human().fix) in both ways, and ask for reach and a clear line themselves.
// anyFace is a what-if of tools/bot.mjs (--anyface); it does not ship.
// R413: the height of the night's box, the stand-in for a thing the page has no shape for (things.js draws it this high): a
// stand-in's size, not a number of the kit. NEAR: two places that are one, in metres (a rounding, not a reach).
export const BOX_TALL = 0.3;
const NEAR = 1e-6;
const AT_MARKER = 0.35; // Within this distance a turn never cancels an interaction.
const FACING = 0.2; // Minimum dot product for a target to be in front of the guard.

export function makeBody({ nav, map, free, sight, rules, anyFace = false, reachBehind = null }) {
  const NX = nav.NX, NY = nav.NY, res = nav.res, pl = rules.player, hand = rules.hand, R = hand.body;
  const order = { still: 0, sneak: 1, walk: 2, run: 3 };
  const stand = map.noise.find(m => m.code === 'N29');
  const amphora = map.noise.find(m => m.code === 'N22');
  const pots = map.noise.find(m => m.code === 'N23');
  const table = map.furn.find(f => f.id === 'staff_table');
  const drinks = map.furn.find(f => f.room === 'paintings' && f.id === 'drinks');
  // These are below the sight grid: a high throw can clear them, but
  // a dropped crate should break on the wood rather than inside it.
  const freight = map.furn.filter(f => f.room === 'dock' && (f.id === 'dock_bench' || f.id === 'pallets'));
  function dockFloor(x, z) {
    for (const f of freight)
      if (x >= f.x0 && x <= f.x1 && z >= f.y0 && z <= f.y1) return f.h;
    return onHallRunner(x, z) ? WOOL_HEIGHT : 0;
  }
  const glassFloor = (x, z) => x >= drinks.x0 && x <= drinks.x1 &&
    z >= drinks.y0 && z <= drinks.y1 ? drinks.h : onHallRunner(x, z) ? WOOL_HEIGHT : 0;
  // Only the slab supports a drop. The map footprint includes the seats
  // on all four sides; their outside edges aren't part of the table.
  const mugFloor = (x, z) => x >= table.x0 + .35 && x <= table.x1 - .35 &&
    z >= table.y0 + .35 && z <= table.y1 - .35 ? table.h : onHallRunner(x, z) ? WOOL_HEIGHT : 0;
  const cart = map.furn.find(f => f.room === 'corridor' && f.id === 'cart');
  let cartSettles = 0;
  // The cart is already on the walking grid. Only its load needs a
  // landing surface. Once over, its back is the new shelf, extending
  // from the same rear edge by the original height into the aisle.
  function sprayFloor(x, z) {
    if (cart && x >= cart.x0 && x <= cart.x1 && z >= cart.y0 &&
        z <= (cartSettles ? cart.y0 + cart.h : cart.y1))
      return cartSettles ? cart.y1 - cart.y0 : cart.h;
    return onHallRunner(x, z) ? WOOL_HEIGHT : 0;
  }
  // The donation stand is low enough to see and throw over. It isn't
  // baked into the walking grid, so give the top its own footprint.
  const trayFloor = (x, z) => overStand(stand, x, z) ? stand.on : onHallRunner(x, z) ? WOOL_HEIGHT : 0;
  const isFree = (x, z) => { const i = Math.floor(x / res), j = Math.floor(z / res); return i >= 0 && j >= 0 && i < NX && j < NY && free[j * NX + i] === 1; };
  const ok = (x, z, margin = 0) => {
    const r = R + margin;
    if (stand && overStand(stand, x, z, r + .055)) return false;
    if (onPotteryStand(amphora, pots, x, z, r)) return false;
    return isFree(x - r, z - r) && isFree(x + r, z - r) && isFree(x - r, z + r) && isFree(x + r, z + r);
  };
  const blocked = (x, z) => { const i = Math.floor(x / res), j = Math.floor(z / res); return i < 0 || j < 0 || i >= NX || j >= NY || sight[j * NX + i] !== 0; };
  function clearLine(x0, y0, x1, y1) {
    const dx = x1 - x0, dy = y1 - y0, n = Math.max(2, Math.ceil(Math.hypot(dx, dy) / 0.1));
    for (let i = 1; i < n; i++) { const t = i / n; if (blocked(x0 + dx * t, y0 + dy * t)) return false; }
    return true;
  }
  // the nearest place a body can stand to a point (for things that sit on furniture)
  function standOff(x, z) {
    let b = 1e9;
    for (let j = -30; j <= 30; j++) for (let i = -30; i <= 30; i++) { const px = x + i * 0.05, pz = z + j * 0.05; if (ok(px, pz)) b = Math.min(b, Math.hypot(px - x, pz - z)); }
    return b;
  }
  const byCode = (list) => Object.fromEntries(list.map((o) => [o.code, o]));
  const mapHide = byCode(map.hides), mapJob = byCode(map.jobs), mapNoise = byCode(map.noise);
  // R396 (lead mails 643 and 675 of Dec 16, 2026): what covers a hiding spot and is the night's own, not the room's. It is said
  // once, here, by the rectangular piece of the map's furniture the spot is in (`obj`), never by the spot's words: the coats of
  // a rail, the curtain of an alcove. On a night the spot is shut such a covering is taken away (things.js draws it only on a
  // night the spot is open); every other spot keeps what the room built for it, locked or boarded. No rule reads it.
  const pieceOf = (code) => map.furn.find((q) => q.id === mapHide[code]?.obj && q.shape === 'rect') ?? null;
  const COVERS = new Map([['coats', 'coats'], ['alcove', 'curtain']]);
  const coverOf = (code) => COVERS.get(pieceOf(code)?.id) ?? null;
  // everything a hand can act on, with its place in the rules' lists
  const switches = nav.switches.map((s, i) => ({ i, x: s.x, z: s.y, node: s.node, room: s.room }));
  const hides = nav.hides.map((h, i) => ({ i, code: h.code, x: h.x, z: h.y, ex: h.ex, ez: h.ey, node: h.node,
    name: h.code === 'H15' ? HALL_COVER : h.name, entry: h.entry, posture: mapHide[h.code]?.posture ?? h.posture,
    // R251: how high the eye is in the spot (m). Its own height where the map gives one (data/map.json, hides, `eye`), else the
    // number of its posture in config/rules.json: hand.eye standing, hand.crouch for any other. Read when asked, so that a
    // change by a test or the panel holds. The headset's rig reads it here too. No rule reads it.
    own: typeof mapHide[h.code]?.eye === 'number' ? mapHide[h.code].eye : null,
    get eye() { return this.own ?? (this.posture === 'stand' ? hand.eye : hand.crouch); },
    // R264: how high over the floor what is over the eye in the spot is (m), where the map gives it (data/map.json, hides, `roof`);
    // null where it gives none. The headset reads it here and darkens the picture before the eye reaches it. No rule reads it.
    roof: typeof mapHide[h.code]?.roof === 'number' ? mapHide[h.code].roof : null,
    // the outline of the piece the spot is in (the map's furniture, `obj`), where it is a rectangle: on the way out the eye
    // stays at the spot's height until the body is out from under or inside it (R245: a head does not rise through a van)
    piece: pieceOf(h.code),
    // R396: cover: 'coats', 'curtain' or null; coverGoneWhenShut: on a night the spot is shut its covering is not there
    cover: coverOf(h.code), coverGoneWhenShut: coverOf(h.code) !== null,
    kind: h.kind, shut: mapHide[h.code]?.blocked ?? 'shut', view: mapHide[h.code]?.view ?? '',
    // lx, lz: the point the eyes look at from inside (R116). The map's own look point for the spot (data/map.json, hides, look: [x, y])
    // where what its `view` names is not at the way in; else the way in. The way out stays ex, ez. No rule reads it.
    lx: mapHide[h.code]?.look?.[0] ?? h.ex, lz: mapHide[h.code]?.look?.[1] ?? h.ey }));
  const jobs = nav.jobs.map((j, i) => ({ i, code: j.code, x: j.x, z: j.y, wx: mapJob[j.code]?.wx ?? j.x, wz: mapJob[j.code]?.wy ?? j.y, node: j.node, room: j.room, secs: j.secs, what: mapJob[j.code]?.what ?? j.what, fix: fixWords(j.code, mapJob[j.code]?.fix) }));
  // R413 (lead mail 677): tall: how high what is drawn for the thing stands, in metres (things.js writes it for the shape the
  // page shows now; until it has, the night's box). air: is the thing in the air now: the list of flights itself, asked, and
  // no second count (a thing in the air cannot be taken up: nearestThrowable).
  const makers = nav.noise.map((m, i) => {
    const off = standOff(m.x, m.y);
    // takes: what the hand takes from it, in the map's own words (R68): spray bottles from the cleaning cart, a gauntlet from the table of helmets
    return { i, code: m.code, name: m.name, takes: typeof mapNoise[m.code]?.throw === 'string' ? mapNoise[m.code].throw : '', kind: m.kind, canThrow: !!m.throw, x: m.x, z: m.y, y: 0, node: m.node, moved: false, broken: false,
      tall: BOX_TALL, get air() { return flying.some((f) => f.i === i); },
      support: m.code === 'N3' ? dockFloor : m.code === stand?.code ? trayFloor : m.code === 'N12' && cart ? sprayFloor :
        m.code === 'N10' && table ? mugFloor : m.code === 'N26' && drinks ? glassFloor : null,
      knock: m.kind === 'auto' ? hand.auto : Math.max(hand.bump, off + hand.brush),
      // how near the body must be to take it up: a thing in the middle of a wide table is taken by leaning over from the table's edge
      take: Math.max(hand.use, off + hand.lean) };
  });

  const guides = makers.find(m => m.code === 'N28');
  const easel = makers.find(m => m.code === 'N24');
  const storage = makers.filter(m => m.code === 'N4' || m.code === 'N5');
  const dock = makers.filter(m => m.code === 'N1' || m.code === 'N2' || m.code === 'N3');
  const tools = makers.find(m => m.code === 'N6');
  const sprays = makers.find(m => m.code === 'N12');
  // Slide along an upright piece on a quiet pass. Once it has tipped
  // away, the guard can step over the empty patch without another hit.
  function uprightAt(x, z, night) {
    for (const m of dock) {
      if (!m.moved && !m.broken && !night.nmDone[m.i] && touchesDock(m.code, x - m.x, z - m.z, R)) return m;
    }
    for (const m of storage) {
      if (!night.nmDone[m.i] && touchesStorage(m.code, x - m.x, z - m.z, R)) return m;
    }
    if (easel && !night.nmDone[easel.i] && touchesEasel(x - easel.x, z - easel.z, R)) return easel;
    if (guides && !night.nmDone[guides.i] && touchesStand(x - guides.x, z - guides.z, R)) return guides;
    if (tools?.touches && !night.nmDone[tools.i] && tools.touches(x, z, R)) return tools;
    return null;
  }

  // a night starts facing the nearest door of the room it starts in
  const startYaw = (() => {
    let best = null, bd = 1e9;
    for (const d of map.doors) if (d.a === map.start.room || d.b === map.start.room) { const far = Math.hypot(d.x - map.start.x, d.y - map.start.y); if (far < bd - 1e-9) { bd = far; best = d; } }
    return best ? Math.atan2(-(best.x - map.start.x), -(best.y - map.start.y)) : Math.PI;
  })();
  const s = {
    x: 0, z: 0, px: 0, pz: 0, yaw: Math.PI, pitch: 0, eye: hand.eye, peye: hand.eye, torch: true, tablet: false, cam: 0, crouch: false,
    holding: -1, hidden: -1, phase: 'free', pace: 'still', focus: null, prompt: '', said: '', saidAbout: '', saidUntil: -1, steps: 0, caught: false,
    held: null, offer: -1, coverRequest: null, statueHold: null,
    // The next rules tick consumes the entry index (-1 for none) or exit.
    // Releasing the grip or opening the tablet meanwhile cannot cancel it.
    get entryQueued() { return acc.hide; },
    get exitQueued() { return acc.leave; },
    get loadMoving() { return flying.length > 0 || this.steps < cartSettles; },
  };
  let acc = null, useWas = false, hideFrom = null, hideT = 0, hideN = 0, flying = [], lightTick = -1;
  const freshAcc = () => ({ pace: 'still', sw: -1, hide: -1, leave: false, fix: -1, bumps: [], throws: [], lures: [] });

  function start() {
    Object.assign(s, { x: map.start.x, z: map.start.y, px: map.start.x, pz: map.start.y, yaw: startYaw, pitch: 0, eye: hand.eye, peye: hand.eye, torch: true, tablet: false, cam: 0,
      crouch: false, holding: -1, hidden: -1, phase: 'free', pace: 'still', focus: null, prompt: '', said: '', saidAbout: '', saidUntil: -1, steps: 0, caught: false, held: null, offer: -1,
      coverRequest: null, statueHold: null, beam: null, beamFrom: null, hand: null });      // R500: the last night's hand light and hand are not this night's; the first step's own pose sets them, as it always did
    cartSettles = 0; lightTick = -1;
    for (const m of makers) { const n = nav.noise[m.i]; m.x = n.x; m.z = n.y; m.y = m.support?.(m.x, m.z) ?? 0; m.moved = false; m.broken = false; }
    acc = freshAcc(); useWas = false; hideFrom = null; hideT = 0; hideN = 0; flying = [];
  }
  start();

  const fwd = () => [-Math.sin(s.yaw), -Math.cos(s.yaw)], tall = map.creatures.map((c) => c.tall);
  // R426: `about` is what the timed line is about, kept beside it as saidAbout: 'shut spot' for the reason a hiding spot is shut,
  // '' for every other line. The picture reads it (screens.js, leftOut); no rule does, and the line and its time are as they were.
  function say(text, about = '') { s.said = text; s.saidAbout = about; s.saidUntil = s.steps + 150; }

  // the thing in front of the hand: near enough, in view, and with a clear line to its point of the walking grid (what the rules ask for)
  let held = -1, keeping = false;              // the fault the use key holds (its index in jobs), or -1; keeping: the intent keeps a hold (see the top)
  function findFocus(night, keep = -1) {
    const [fx, fz] = fwd(); let best = null, bs = 1e9;
    const consider = (kind, o, x, z, extra) => {
      const dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz); if (d > hand.use) return;
      const kept = kind === 'job' && o.i === keep;
      const facing = kept || d < AT_MARKER ? 1 : (dx * fx + dz * fz) / d;
      if (facing < FACING && !extra?.behind && !(anyFace && kind === 'job')) return;
      if (Math.hypot(nav.x[o.node] - s.x, nav.y[o.node] - s.z) > hand.reach || !clearLine(s.x, s.z, nav.x[o.node], nav.y[o.node])) return;
      const score = kept ? -1 : d + (1 - facing) * 1.5; if (score < bs) { bs = score; best = { kind, i: o.i, o, ...extra }; }
    };
    for (const j of night.jobs) if (j.fixedAt < 0) { const o = jobs.find((q) => q.code === j.code); consider('job', o, o.wx, o.wz, { job: j.idx, left: Math.max(0, j.secs - j.prog) }); }
    for (const o of switches) consider('switch', o, o.x, o.z);
    for (const o of hides) consider('hide', o, o.ex, o.ez, { open: night.hideOpen[o.i] === 1 });
    for (const o of makers) if (o.kind === 'lure') consider('lure', o, o.x, o.z);
    // The mouse aims the beam and the view together. A free hand can
    // reach back for the escape switch, never past a foreground action.
    // Check both distances and the wall from the feet AFTER this step.
    if (!best && reachBehind && !s.loadMoving && s.holding < 0) {
      const plate = reachBehind(s, night);
      if (plate) consider('switch', plate, plate.x, plate.z, { behind: true });
    }
    return best;
  }
  function nearestThrowable() {
    let best = null, bd = 1e9;
    for (const m of makers) {
      if (!m.canThrow || m.broken || m.air) continue;
      // Don't offer the resting position while the bottles are sliding
      // over the rim. Both the controller and a click use this answer.
      if (m === sprays && s.steps < cartSettles) continue;
      const d = Math.hypot(m.x - s.x, m.z - s.z);
      if (d <= m.take && d <= bd && (d < 0.4 || clearLine(s.x, s.z, m.x, m.z))) { bd = d; best = m; }
    }
    return best;
  }
  let W = WORDS.keys;                          // the words of whatever fills the intent now (game.js sets them with the source)
  let byHand = null;                           // R301: (code) => is this fault fixed by the source's hand itself; null: none is
  let atEdge = null;                           // R333: (code) => is this hiding spot one the source's hand gets into and out of at its edge; null: none is
  function coverLine(h, inside, night) {
    // A completed grip can open again before human() hands the action
    // to the rules. Follow that queued action, not the glove's pose.
    const pending = inside ? s.exitQueued : s.entryQueued === h.i;
    const heading = inside ? coverHeading(night.coverWait, night.coverGoal) : '';
    return coverPrompt(W, atEdge, h, inside, s.holding >= 0, heading, s.tablet, pending);
  }
  // R431: `offer` is the number (in makers, from 0) of the thing the prompt offers to pick up, and -1 with any other prompt or
  // none. It is the very thing the pick-up line names, written where the line is made, so the words and the number cannot part.
  function promptFor(night) {
    const f = s.focus; s.offer = -1;
    if (s.phase === 'hidden') return coverLine(hides[s.hidden], true, night);
    if (s.phase !== 'free') return '';
    if (f?.kind === 'job') {
      // R301: a fault the source's hand fixes itself has the map's own fix words and the seconds left, and names no button
      // R483: the table's own words for that fault, if it has them; R505: and for the part of its work that is paid; R517: and,
      // first, for the part the source's hand says is due now (asked here, for the share paid at this step; no answer, or one
      // the table has no words for, leaves the line as it was)
      if (byHand?.(f.o.code)) {
        const { code, secs, fix } = f.o, done = 1 - f.left / secs;
        const part = byHand.part?.(code, done);
        if (code === 'J12') f.tapStep = part;
        const cue = W.approach?.[code]?.[byHand.approach?.(code, part)];
        // The marker can be in focus before the glove can reach. Keep
        // this step for pause, even if tracking stops on headset exit.
        if (cue) { f.approach = cue; return cue; }
        const end = byHand.stageEnd?.(code, done);
        const left = partSeconds(f.left, secs, end);
        return FIX_BY_HAND(byPartWords(W, code, part) ?? byHandWords(W, code, fix, done), left);
      }
      // A keyboard player holds E throughout; there is no wrist turn.
      if (f.o.code === 'J12' && held === f.i) f.tapStep = TAP_STEP.hold;
      const action = caseKeyDue(f.o, night.jobs[f.job]) ? CASE_TASK.key : f.o.fix;
      // while a kept hold is on, the words say what keeps it: the key down and the feet still; the view is free (W.keep, input.js)
      if (keeping && held === f.i && W.keep) return `${W.keep}: ${action} (${f.left.toFixed(1)} s)`;
      return `${W.hold}: ${action} (${f.left.toFixed(1)} s)`;
    }
    if (f?.kind === 'hide') {
      const h = f.o;
      if (!f.open) return closedCover(h, hides, night.hideOpen).text;
      if (atEdge?.engaged?.(h)) f.engaged = true;
      // The exit puts us on the entry marker. Keep the grip live, but give
      // directions the line back until the guard turns toward cover again.
      // A snap along the aisle is side-on. Use the same facing threshold
      // as findFocus, so floating point noise at 90° can't bring it back.
      if (!f.engaged && Math.hypot(h.ex - s.x, h.ez - s.z) < AT_MARKER) {
        const [fx, fz] = fwd();
        const dx = h.x - s.x, dz = h.z - s.z;
        if (fx * dx + fz * dz < FACING * Math.hypot(dx, dz)) return '';
      }
      return coverLine(h, false, night);
    }
    if (f?.kind === 'switch') {
      if (f.behind) return `${W.use}: ${lightRoom(f.o.room)}`;
      const r = night.R[f.o.room];
      // R451 (lead 931 and 953): a switch still set to on while the breaker is out says so, with the press that sets it off
      if (night.roomLit[r]) {
        if (night.F.dark) return `Power out · ${W.use}: switch off`;
        f.canDarken = true;
        return `${W.use}: room light off`;
      }
      if (night.F.dark) return `${W.use}: light switch (the breaker is out)`;
      if (night.t < night.coolUntil[r]) return `${W.use}: light switch (the breaker is resting)`;
      // A sprint past this plate would light another room. Mark the
      // action, not the wording or the hand the player uses for it.
      f.canLight = true;
      return `${W.use}: room light on`;
    }
    if (f?.kind === 'lure') return f.o.code === 'N27'
      ? `${W.use}: ring ticket bell` : `${W.use}: set it going (${f.o.name})`;
    // The trolley is in the sprint line. Name the load in one line and
    // teach the release, not another squeeze, once the VR grip is shut.
    const load = makers[s.holding];
    if (load?.code === 'N3') return W.swing ? 'Swing and release to distract' : `${W.grab}: throw to distract`;
    if (load?.code === 'N7') return W.swing ?? `${W.grab}: throw paint tins`;
    if (load?.code === 'N10') return W.swing ?? `${W.grab}: throw mugs`;
    if (load?.code === 'N12') return W.swing ?? `${W.grab}: throw spray bottles`;
    if (load?.code === 'N29') return W.swing ?? `${W.grab}: throw coin tray`;
    if (load?.code === 'N21') return W.swing ?? `${W.grab}: throw bottles`;
    if (load?.code === 'N26') return W.swing ?? `${W.grab}: throw glasses`;
    const of = (m) => (m.takes ? `${m.takes} (${m.name})` : `(${m.name})`);
    if (load) return `${W.grab}: throw ${of(load)}`;
    const t = nearestThrowable();
    if (t) {
      // Clear the cart cue when looking down the aisle at a pursuer.
      // Keep the physical grip and hints for loads on the floor usable.
      if (t === sprays && t.y > 0) {
        const [fx, fz] = fwd(), dx = t.x - s.x, dz = t.z - s.z;
        if (dx * fx + dz * fz < 0.2 * Math.hypot(dx, dz)) return '';
      }
      s.offer = t.i;
      // On the dock the tablet can be pointing to the loose crate for cover.
      if (t.code === 'N3' || t.code === 'N21') return `${W.grab}: take bottles`;
      if (t.code === 'N7') return `${W.grab}: take paint tins`;
      if (t.code === 'N10') return `${W.grab}: take mugs`;
      if (t.code === 'N12') return `${W.grab}: take spray bottles`;
      if (t.code === 'N29') return `${W.grab}: take coin tray`;
      if (t.code === 'N26') return `${W.grab}: take glasses`;
      return `${W.grab}: pick up ${of(t)}`;
    }
    return '';
  }

  // Things in the air, one body step of them: a fixed-step arc; whatever blocks sight (a wall, a tall cabinet) stops them and they
  // drop. One that comes down is kept for the rules (acc.throws; human() hands it over once). step() calls this once at every
  // body step, whatever the body is doing: a thing thrown flies on and comes down while the body is in a hiding spot or on its
  // way into or out of one, as it does while the body is free (R595). Before, it hung in the air until the body was out.
  function advanceFlying() {
    for (const p of flying) {
      p.vy -= hand.gravity * BODY_DT;
      const m = makers[p.i];
      const nx = p.x + p.vx * BODY_DT, nz = p.z + p.vz * BODY_DT;
      // A low throw against the stand drops beside it; a release above
      // the pad lands on top. Both go through the single impact queue.
      if (blocked(nx, nz) || (m.support && m.support(nx, nz) > p.y + NEAR)) {
        p.vx = 0; p.vz = 0;
      } else { p.x = nx; p.z = nz; }
      p.y += p.vy * BODY_DT;
      const floor = m.support?.(p.x, p.z) ?? 0;
      m.x = p.x; m.z = p.z; m.y = Math.max(floor, p.y);
      if (p.y <= floor) { p.done = true; if (m.kind === 'shatter') m.broken = true; acc.throws.push({ i: p.i, x: p.x, y: p.z }); }
    }
    if (flying.some((p) => p.done)) flying = flying.filter((p) => !p.done);
  }

  // one body step. `i` is the intent, `night` the rules' night (read only here)
  function step(i, night) {
    if (sprays && !cartSettles && night.nmDone[sprays.i]) {
      cartSettles = s.steps + CART_TIP_STEPS;
      if (!sprays.moved) sprays.y = sprayFloor(sprays.x, sprays.z);
    }
    s.steps++; s.px = s.x; s.pz = s.z; s.peye = s.eye;
    s.yaw += i.turn[0]; s.pitch = Math.max(-1.45, Math.min(1.45, s.pitch + i.turn[1]));
    s.beam = null; s.beamFrom = null; s.hand = i.hand ?? null; s.held = null;
    if (i.beam) { const d = i.beam.dir ?? i.beam, l = Math.hypot(d[0], d[1], d[2]); if (l > 1e-6) { s.beam = [d[0] / l, d[1] / l, d[2] / l]; s.beamFrom = i.beam.from ?? null; } }
    s.torch = !!i.flashlight; s.tablet = !!i.tablet; if (i.cam >= 0) s.cam = i.cam; s.crouch = !!i.crouch;
    const P = night.P, press = i.use && !useWas; useWas = !!i.use;

    // in, getting into or getting out of a hiding spot: the rules keep the time, the body follows
    const was = s.phase;
    s.phase = P.entering > 0 ? 'entering' : P.exiting > 0 ? 'exiting' : P.hidden >= 0 ? 'hidden' : 'free';
    // A trigger pull can cut a hold between two ticks of the night.
    // Toggling it back on can't confirm a second hit until the next tick.
    if (lightTick !== night.t) { lightTick = night.t; s.statueHold = P.statueHold ?? null; }
    if (s.phase !== 'free' || (!s.torch && s.statueHold === 'beam')) s.statueHold = null;
    if (s.coverRequest && (s.phase !== 'free' || night.jobs.some(j => j.fixedAt < 0))) s.coverRequest = null;
    if (s.phase !== 'free') {
      const h = hides[P.hidden >= 0 ? P.hidden : P.hideIdx]; s.hidden = h.i;
      if (s.phase !== was) { hideT = 0; hideN = 0; hideFrom = [s.x, s.z]; }
      hideT += BODY_DT; hideN++;
      const low = h.eye;
      if (s.phase === 'entering') { const k = Math.min(1, hideT / pl.hideEnter); s.x = hideFrom[0] + (h.x - hideFrom[0]) * k; s.z = hideFrom[1] + (h.z - hideFrom[1]) * k; s.eye += (low - s.eye) * 0.2; }
      else if (s.phase === 'hidden') { s.x = h.x; s.z = h.z; s.eye += (low - s.eye) * 0.2; if (press) acc.leave = true; }
      // R414: the way out is walked in the steps the rules give it, so that its last step stands on the way-out place and the
      // first free step goes on from there. The night takes the first quarter second off the time (player.hideExit) on the
      // step that starts it (src/sim/night.js, leaveHide and the lines that count P.exiting down), so the body is 'exiting'
      // for one rules step less than the time holds: with 0.8 s that is 45 body steps, not 48. Counted in whole steps, so
      // the last one is the place itself and not a hair off it. The time, the place and the step it ends on are the night's.
      else { const steps = Math.max(1, (Math.ceil(pl.hideExit / RULES_DT) - 1) * BODY_PER_RULE), k = Math.min(1, hideN / steps); s.x = h.x + (h.ex - h.x) * k; s.z = h.z + (h.ez - h.z) * k; const f = h.piece, inIt = !!f && s.x >= f.x0 && s.x <= f.x1 && s.z >= f.y0 && s.z <= f.y1; s.eye += ((inIt ? low : hand.eye) - s.eye) * 0.2; }
      s.pace = 'still'; s.focus = null; s.prompt = promptFor(night);
      advanceFlying();
      return;
    }
    if (was !== 'free') { const h = hides[s.hidden]; s.x = h.ex; s.z = h.ez; if (!ok(s.x, s.z)) { s.x = nav.x[h.node]; s.z = nav.y[h.node]; } s.px = s.x; s.pz = s.z; s.hidden = -1; }

    // feet
    let mx = i.move[0], mz = i.move[1]; const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
    const want = s.crouch ? 'sneak' : i.pace === 'run' ? 'run' : i.pace === 'sneak' ? 'sneak' : 'walk';
    const v = pl[want], sin = Math.sin(s.yaw), cos = Math.cos(s.yaw);
    const dx = (-sin * mz + cos * mx) * v * BODY_DT, dz = (-cos * mz - sin * mx) * v * BODY_DT;
    const x0 = s.x, z0 = s.z;
    let pressed = null;
    if (len > 0.01) {
      const across = uprightAt(s.x + dx, s.z, night);
      if (across) pressed = across;
      else if (ok(s.x + dx, s.z)) s.x += dx;
      const along = uprightAt(s.x, s.z + dz, night);
      if (along) pressed = along;
      else if (ok(s.x, s.z + dz)) s.z += dz;
    }
    const went = Math.hypot(s.x - x0, s.z - z0);
    s.pace = went > 1e-4 ? want : 'still';
    if (order[s.pace] > order[acc.pace]) acc.pace = s.pace;
    s.eye += ((s.crouch ? hand.crouch : hand.eye) - s.eye) * 0.25;

    // the hand
    keeping = !!i.keep;
    s.focus = findFocus(night, keeping && i.use && s.pace === 'still' ? held : -1);
    const f = s.focus;
    held = i.use && f?.kind === 'job' && s.pace === 'still' ? f.i : -1;
    if (press && f) {
      if (f.kind === 'switch') acc.sw = f.i;
      else if (f.kind === 'hide') {
        if (f.open) acc.hide = f.i;
        else {
          const { text, to } = closedCover(f.o, hides, night.hideOpen);
          say(text + '.', 'shut spot');
          // Don't redirect a passing glance or interfere with a repair.
          s.coverRequest = to < 0 || night.jobs.some(j => j.fixedAt < 0) ? null : { from: f.i, to, at: night.t };
        }
      }
      else if (f.kind === 'lure') acc.lures.push(f.i);
    }
    acc.fix = i.use && f?.kind === 'job' && s.pace === 'still' ? f.job : -1;
    // Keep the current press on this step's focus, not the rules tally:
    // human() consumes the tally at a tick and a finger can lift between ticks.
    if (f?.kind === 'job' && f.o.code === 'J6') {
      f.keypad = { keyboard: !byHand?.('J6'), pressing: acc.fix === f.job };
    }
    // Lead mail 816 (R413): a source may say with its grab which thing its hand was offered (`want`: the thing's number in
    // makers, from 0). The body, its feet moved, still makes its own choice, the only one there is; `want` can only refuse it:
    // with a `want` that is not that very number nothing is taken at this step (another thing, a thing the body has no choice
    // of, a number out of the list, anything that is not a number). No `want` at all (keys and mouse, the players of the
    // balance, the film): as before. Lead mail 846: "no `want` at all" is an intent that has no such field. A `want` that is
    // there and holds undefined is a `want` that is no number: it refuses, as null does.
    const had = s.holding;                                      // R575: what the hand held before this step could take anything up
    if (i.grab && s.holding < 0) { const m = nearestThrowable(); if (m && (!('want' in i) || i.want === m.i)) { s.holding = m.i; m.moved = true; } }
    // R413: a source may say where the FOOT of the thing in its hand is at this step (`held`: [x, y, z] in the world), and the
    // thing is then there and a throw starts there, so that what hangs from a hand is let go from where it hangs. It is taken
    // only at a step it is given, with a thing held and with the real hand given at the same step, as three numbers, and no
    // farther from that hand than the thing is tall (what hangs from a hand cannot be); else it is not used and all is as it is
    // without one. It is never under the floor the hand itself is kept over (0). `hand` stays the real hand; a source that
    // gives no `held` (keys and mouse, the players of the balance, the film) runs the lines it ran before.
    const anchor = () => {
      const a = i.held, h = s.hand, m = makers[s.holding];
      if (!m || !h || !Array.isArray(a) || a.length !== 3 || !a.every(Number.isFinite) || !h.every(Number.isFinite)) return null;
      if (Math.hypot(a[0] - h[0], a[1] - h[1], a[2] - h[2]) > m.tall + NEAR) return null;
      return [a[0], Math.max(0, a[1]), a[2]];
    };
    s.held = anchor();
    // R575 (lead 1050, a trial): a source whose real grip is not tracked at this step may say where the foot of the thing ALREADY
    // in the hand is carried (`carry`: { thing, steps, foot: [x, y, z] in the world }; thing: its number in makers; steps: the
    // body's count before this step). It is used at this step only, for that thing only, as its foot and as where a throw of it
    // starts, and for nothing else: `hand` stays what the source gave (or null), nothing is taken, let go, reached or sped by
    // it, and the body keeps nothing of it: no state, nothing for the next step. It is not used: with a `held` in the intent (a
    // real one is never moved by it, a refused one is not replaced by it), with nothing held before this step (a thing taken
    // up at this step), for another thing, for another count of steps, or where it is not exactly that shape with three
    // finite numbers; then all is as it is without one. Never under the floor (0).
    const carried = () => {
      try {
        const c = i.carry;
        if (s.held || i.held != null || c === null || typeof c !== 'object' || had < 0 || s.holding !== had) return null;
        const thing = c.thing, steps = c.steps, f = c.foot;
        if (thing !== had || steps !== s.steps - 1 || !Array.isArray(f) || f.length !== 3) return null;
        const x = f[0], y = f[1], z = f[2];
        return Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z) ? [x, Math.max(0, y), z] : null;
      } catch { return null; }
    };
    const carry = carried();
    if (i.throw && s.holding >= 0) {
      const cp = Math.cos(s.pitch), d = [-sin * cp, Math.sin(s.pitch), -cos * cp];
      const from = s.held ?? carry ?? s.hand ?? [s.x + d[0] * 0.3, s.eye - 0.15, s.z + d[2] * 0.3], w = i.throw.dir, wl = w ? Math.hypot(w[0], w[1], w[2]) : 0;
      if (wl > 1e-6) { const v = Math.min(hand.throwMax, Math.max(0, i.throw.speed ?? hand.throw)) / wl; flying.push({ i: s.holding, x: from[0], y: from[1], z: from[2], vx: w[0] * v, vy: w[1] * v, vz: w[2] * v }); }   // the hand's own swing
      else flying.push({ i: s.holding, x: from[0], y: from[1], z: from[2], vx: d[0] * hand.throw, vy: d[1] * hand.throw + 1.5, vz: d[2] * hand.throw });
      s.holding = -1;
    }
    if (s.holding >= 0) {
      const m = makers[s.holding];
      if (s.held) { m.x = s.held[0]; m.y = s.held[1]; m.z = s.held[2]; }                                    // where the source says its foot is (R413)
      else if (carry) { m.x = carry[0]; m.y = carry[1]; m.z = carry[2]; }                                   // where the source says it is carried, its grip not tracked (R575)
      else if (s.hand) { m.x = s.hand[0]; m.y = Math.max(0, s.hand[1]); m.z = s.hand[2]; }                        // in the hand the source tells of
      else { m.x = s.x - cos * 0.25 - sin * 0.4; m.z = s.z + sin * 0.25 - cos * 0.4; m.y = s.eye - 0.45; }   // in the left hand
      if (m.support) m.y = Math.max(m.y, m.support(m.x, m.z));
    }
    advanceFlying();
    // knocked by the body: only at a walk or a run, never at a sneak or a crouch
    // Even starting a sprint against the shelf after a sneak can tip
    // it. Don't retrigger at the empty footprint after the cooldown.
    if (pressed && !pressed.moved && want !== 'sneak' && !acc.bumps.includes(pressed.i)) {
      acc.bumps.push(pressed.i);
      if (pressed.kind === 'shatter') pressed.broken = true;
    }
    if (s.pace === 'walk' || s.pace === 'run') for (const m of makers) {
      // The rack, bin, bucket, chairs and both carts stay down. Don't
      // send the Listener back to an empty patch after the cooldown.
      if (night.nmDone[m.i] && (m.code === 'N1' || m.code === 'N2' || m === guides || m === sprays || m === tools || m === easel || m.code === 'N25' ||
          m.code === 'N5' || m.code === 'N9' || m.code === 'N13' || m.code === 'N14' || m.code === 'N33')) continue;
      if (m.kind === 'lure' || m.moved || m.broken || night.nmDone[m.i] > night.t || acc.bumps.includes(m.i)) continue;
      if (brushDistance(m, s.x, s.z) <= m.knock) {
        acc.bumps.push(m.i);
        if (m.kind === 'shatter') m.broken = true;
        if (m.code === 'N25') acc.ropeX = ropeContact(s.x, m.x);
      }
    }
    s.prompt = promptFor(night);
  }

  // what the rules are told at their next step; the tally starts again
  function human() {
    const [fx, fz] = fwd(), a = acc; acc = freshAcc();
    const h = { x: s.x, y: s.z, fx, fy: fz, pace: a.pace, flash: s.torch, tablet: s.tablet, hide: a.hide, leave: a.leave, fix: a.fix, sw: a.sw, bumps: a.bumps, throws: a.throws, lures: a.lures };
    if (a.ropeX !== undefined) h.ropeX = a.ropeX;
    if (s.beam) {
      // a flashlight held in a hand: the rules are told the way it really points, its rise, the height it is held at, and how tall each creature is
      const b = s.beam, g = Math.hypot(b[0], b[2]), level = g > 1e-3;
      h.fx = level ? b[0] / g : 0; h.fy = level ? b[2] / g : 0; h.fup = level ? b[1] / g : Math.sign(b[1]) * 1e3; h.fh = s.beamFrom?.[1] ?? s.eye; h.ftall = tall;
    }
    return h;
  }

  function view(alpha, t) {
    return {
      t, pos: [s.px + (s.x - s.px) * alpha, s.peye + (s.eye - s.peye) * alpha, s.pz + (s.z - s.pz) * alpha], yaw: s.yaw, pitch: s.pitch, fov: hand.fov,
      // the flashlight: with the view, or where the source's hand holds and points it
      torch: !s.beam ? { on: s.torch, yaw: 0, pitch: 0 }
        : s.beamFrom ? { on: s.torch, yaw: 0, pitch: 0, pos: s.beamFrom, aim: [s.beamFrom[0] + s.beam[0] * 10, s.beamFrom[1] + s.beam[1] * 10, s.beamFrom[2] + s.beam[2] * 10] }
          : { on: s.torch, yaw: Math.atan2(-s.beam[0], -s.beam[2]) - s.yaw, pitch: Math.asin(s.beam[1]) - s.pitch },
    };
  }
  // can a body walk the straight line between two places?
  function walkable(x0, z0, x1, z1, margin = 0) {
    const dx = x1 - x0, dz = z1 - z0, n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.1));
    for (let i = 1; i <= n; i++) if (!ok(x0 + dx * i / n, z0 + dz * i / n, margin)) return false;
    return true;
  }
  // For tests only: stands the body at a place it could walk to, facing a point. A night that uses this is no longer the night of its seed.
  // faceY (m over the floor), if given, tilts the view up or down to the point as far as the neck goes; without it the view is level.
  function put(x, z, faceX, faceZ, faceY) {
    if (s.phase !== 'free' || !ok(x, z)) return false;
    s.x = s.px = x; s.z = s.pz = z; s.pitch = 0;
    if (faceX !== undefined && faceZ !== undefined) {
      s.yaw = Math.atan2(-(faceX - x), -(faceZ - z));
      if (typeof faceY === 'number') s.pitch = Math.max(-1.45, Math.min(1.45, Math.atan2(faceY - s.eye, Math.hypot(faceX - x, faceZ - z))));
    }
    return true;
  }
  // R413 (lead mail 686): the thing a grab would take up from where the body stands NOW, as its number in `makers`, or -1. It is
  // nearestThrowable() itself, asked again at every call: nothing is kept and nothing is changed. It says what is in reach, not
  // whether the body is free to take it (a hand that is full, a body in a hiding spot: state.holding, state.phase), and the body
  // makes its own choice at a grab AFTER the feet of that step have moved (tools/handanchor.mjs counts where the two differ).
  const takeable = () => nearestThrowable()?.i ?? -1;
  return { state: s, get hideTime() { return hideT; }, start, step, human, view, put, switches, hides, jobs, makers, furniture: map.furn,
    get handStageEnd() { return byHand?.stageEnd; },
    takeable, clearLine, walkable, ok, say, words(w, hand = null, edge = null) { W = w ?? WORDS.keys; byHand = typeof hand === 'function' ? hand : null; atEdge = typeof edge === 'function' ? edge : null; },
    // for tests only (R245, R251): a hiding spot's own eye height for this page; null gives it back to the data's
    hideEye(code, metres) { const h = hides.find((q) => q.code === code); if (!h) return false; h.own = metres === null ? (typeof mapHide[code]?.eye === 'number' ? mapHide[code].eye : null) : metres; return true; } };
}
