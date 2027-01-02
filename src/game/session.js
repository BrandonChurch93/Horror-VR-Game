import { makeWorld, createSim, SKILLS } from '../sim/night.js';
import { makePaths } from '../sim/paths.js';
import { BODY_PER_RULE, RULES_DT, SHIFT_HOURS as HOURS, shiftMinute } from '../core/time.js';
import { coverGoal, coverWait, waitingInCover } from './directions.js';
import { N as AUDIO } from '../audio/numbers.js';

// The night in the browser: the rules' world, one night of it, and what the drawing and the sound need from each step.

// The rules' world: the walking grid, the sight grid and the path search. Built once.
export async function loadRulesWorld(navUrl, sightUrl) {
  const [nav, bytes] = await Promise.all([
    fetch(navUrl).then((r) => r.json()),
    fetch(sightUrl).then((r) => r.arrayBuffer()),
  ]);
  const sight = new Uint8Array(bytes);
  const sim = createSim(makeWorld({ nav, sight, paths: makePaths(nav, { keep: 1500 }) }));
  return { nav, sight, sim };
}

// "2:14 AM": two minutes of the night are one hour on the clocks
export { HOURS };
// R450: the whole minutes of the clock are counted first, from the seconds gone: times 360 and only then divided by the night's
// length, floored once. Hours and minutes are cut from that whole number. (Before, the hours were cut off as a fraction and the
// minutes floored from what was left: 12.999999999999998 gave 12, and the minute came a step of the rules late.)
export function clockText(t, nightSeconds) {
  return minuteText(shiftMinute(t, nightSeconds));
}
function minuteText(minutes) {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return `${h === 0 ? 12 : h}:${String(m).padStart(2, '0')} AM`;
}

// One night. `body` is the player's body (body.js), `source` fills its intent (input.js).
// brain: null for a person; 'careless', 'average' or 'careful' lets that scripted player think for the body (the bot).
// the fastest each creature walks in the rules (metres a second): Statue, Lamplighter, Listener
export const topSpeeds = (cfg) => [Math.max(cfg.statue.chase, cfg.statue.patrol), Math.max(cfg.lamp.chase, cfg.lamp.patrol),
  Math.max(cfg.listener.charge, cfg.listener.investigate, cfg.listener.patrol, cfg.listener.searchSpeed)];

// The warning track takes time to fade after the last nearby sound.
// Bridge a beat of silence at the edge of the mix. Use game time so a
// pause can't clear the warning, and forget it on leaving this hide.
export function makeCoverSignal() {
  let lastWait = '', quietAt = null;
  return (sounds, hidden, found, t) => {
    const active = hidden ? coverWait(sounds, found) : '';
    if (!hidden || active) {
      lastWait = active;
      quietAt = null;
    } else if (waitingInCover(lastWait)) {
      quietAt ??= t;
      const elapsed = t - quietAt - AUDIO.music.release;
      if (elapsed < 0) return { wait: lastWait, faded: false };
      if (elapsed < 2.5) return { wait: '', faded: true };
      lastWait = '';
    }
    return { wait: active, faded: false };
  };
}

export function openSession({ sim, nav, map, rules, seed, body, source, brain = null, nightNo = 1, retry = false, retryJobs }) {
  const cfg = structuredClone(rules); delete cfg._from;
  const night = sim.openNight(cfg, brain ? SKILLS[brain] : null, seed, { tell: true, wish: !!brain, retryJobs });
  const roomIds = nav.rooms.map((r) => r.id);
  const jobAt = Object.fromEntries(nav.jobs.map((j) => [j.code, j])), noiseAt = Object.fromEntries(nav.noise.map((m) => [m.code, m]));
  const doorAt = Object.fromEntries(nav.doors.map((d) => [d.code, d]));
  // where each creature was at the last two steps of the rules, to draw it between them
  const places = night.C.map((c) => { const [x, z] = night.posOf(c); return { x0: x, z0: z, x1: x, z1: z, b0: 0, b1: 0 }; });
  // The same for the place the rules have it at, step by step, with nothing smoothed: the scripted player reads this one, as it
  // always did (R89: what is drawn follows the rules' place; what the scripted player aims at is the rules' place itself).
  const ruled = places.map((p) => ({ ...p }));
  // R89. The rules keep a creature at a point of the graph and the part of the next link it has walked. When its target changes
  // (the player crosses to another point) the next link can be another one, and the same part is then counted along it: the
  // place swings sideways by up to a link in one step, though the point the rules read has not moved. What is drawn does not
  // swing: it walks toward the rules' place, in a step by no more than stage.follow.slack times what the creature walked in that
  // step. When it is further off than stage.follow.near metres, what it walked counts as stage.follow.least metres a second at
  // the least, so that one that stands still gets there too; nearer than that, one that stands still stays where it is drawn.
  // It is never faster than stage.follow.most times the fastest the creature walks, never left further behind than
  // stage.follow.lag metres, and the Statue's does not move while a light is on it.
  // trail: the point and the part of a link at the last step.
  const nodePlace = (node) => night.posOf({ node }), follow = cfg.stage.follow ?? null;
  const topSpeed = topSpeeds(cfg);
  const trail = night.C.map((c) => { const [x, z] = nodePlace(c.node); return { x, z, budget: c.budget ?? 0 }; });
  const wakeAt = night.C.map((c) => map.creatures.find((m) => m.id === c.id).wake);
  const listeners = [], inputs = [], story = [];
  let workWas = [];             // the count of the work on each fault (night.jobs: prog) before the last step of the rules
  let sub = 0, sounds = [], told = [], stingSeen = [-1, -1, -1], hourSeen = 0, crouched = false;
  let foundInCover = false;
  const coverSignal = makeCoverSignal();
  let warnedExit = false, statueExitHunt = null;
  body.start(); source.start?.(seed);

  // The sounds of one step of the rules, as plain things a sound maker can play. The list is described in src/game/SOUNDS.md.
  function soundsOf() {
    const out = [], P = night.P, b = body.state, t = night.t;
    const near = [];
    for (const c of night.C) if (c.awake) { const r = night.musicR(c); if (c.dP <= r) near.push({ who: c.id, far: +c.dP.toFixed(2), within: r }); }
    out.push({ what: 'music', near });
    // the guard's own body (kit/11): the heart and the breath by how near a hunt is and while hiding, the clothes on a crouch
    const hunters = night.C.filter((c) => c.awake && c.ep && c.ep.player), hiding = P.hidden >= 0;
    if (near.length || hunters.length || hiding) out.push({ what: 'heartbeat', near: +near.reduce((m, q) => Math.max(m, 1 - q.far / q.within), 0).toFixed(2),
      hunted: hunters.length > 0, hunter: hunters.length ? +Math.min(...hunters.map((c) => c.dP)).toFixed(2) : null, hiding });
    if (hunters.length || hiding) out.push({ what: 'breath', how: hiding ? 'held' : 'fast' });
    if (b.crouch !== crouched) { crouched = b.crouch; out.push({ what: 'cloth', why: crouched ? 'crouch' : 'stand' }); }
    // the clock strikes at 1, 2, 3, 4 and 5 AM (6 AM is `dawn`)
    const hour = Math.floor(t / (cfg.night / HOURS)); if (hour > hourSeen && hour < HOURS) { hourSeen = hour; out.push({ what: 'hour', hour }); }
    night.C.forEach((c, i) => { const u = night.stingUntil[i]; if (u > t && u !== stingSeen[i]) { stingSeen[i] = u; out.push({ what: 'sting', who: c.id }); } });
    for (const e of told) if (e.type === 'sting') out.push({ what: 'sting', who: e.who });      // R441: the sting of a hunt that began as a search for some other sound, told once by the rules (night.js, listenerStep)
    for (const c of night.C) if (c.awake) { const [x, z] = night.posOf(c); out.push({ what: 'creature', who: c.id, mode: c.mode, still: c.i === 0 && c.lit, x: +x.toFixed(2), z: +z.toFixed(2), far: +c.eP.toFixed(2) }); }
    for (const e of night.sounds) {
      if (e.self && (e.what === 'sneak' || e.what === 'walk' || e.what === 'run')) out.push({
        what: 'steps', pace: e.what, x: +b.x.toFixed(2), z: +b.z.toFixed(2),
        wet: !!night.F.water?.includes(nav.room[P.node]), ...(e.muffled && { muffled: true }),
      });
      // in the step a loud job is fixed the rules have already let it go: the job is then the one this step's `fixed` names (R71)
      else if (e.what === 'loud job') out.push({ what: 'fixing', job: night.jobs[P.fixing]?.code ?? told.find((q) => q.type === 'fixed')?.job ?? null, loud: true, x: +b.x.toFixed(2), z: +b.z.toFixed(2) });
      else if (e.what === 'lure') out.push({ what: 'lure', x: nav.x[e.node], z: nav.y[e.node] });
    }
    if (P.fixing >= 0 && !night.jobs[P.fixing].loud) out.push({ what: 'fixing', job: night.jobs[P.fixing].code, loud: false, x: +b.x.toFixed(2), z: +b.z.toFixed(2) });
    for (const j of night.jobs) if (j.fixedAt < 0) { const q = jobAt[j.code]; out.push({ what: 'fault', job: j.code, x: q.x, z: q.y }); }
    for (const e of told) {
      if (e.type === 'wake') { const c = night.C.find((q) => q.id === e.who), [x, z] = night.posOf(c); out.push({ what: 'wake', who: e.who, x, z }); }
      else if (e.type === 'break') out.push({ what: 'fault starts', job: e.job, x: jobAt[e.job].x, z: jobAt[e.job].y });
      else if (e.type === 'fixed') out.push({ what: 'fault fixed', job: e.job, x: jobAt[e.job].x, z: jobAt[e.job].y });
      else if (e.type === 'light') out.push({ what: 'light on', room: e.room });
      else if (e.type === 'lightout') out.push({ what: e.by === 'hand' ? 'light off' : 'breaker pops', room: e.room });
      else if (e.type === 'click') out.push({ what: 'dead switch', room: e.room, why: e.why });
      else if (e.type === 'snuff') out.push({ what: 'light put out', room: e.room, who: 'lamp' });
      else if (e.type === 'bump') { const m = noiseAt[e.what]; out.push({ what: 'knocked', thing: m.code, kind: m.kind, name: m.name, x: e.x ?? m.x, z: m.y }); }
      else if (e.type === 'thrown') { const m = noiseAt[e.what]; out.push({ what: 'landed', thing: m.code, kind: m.kind, name: m.name, x: e.x, z: e.y }); }
      else if (e.type === 'lure') { const m = noiseAt[e.what]; out.push({ what: 'lure starts', thing: m.code, name: m.name, seconds: e.secs, x: m.x, z: m.y }); }
      else if (e.type === 'bang') out.push({ what: 'fire door bangs', door: e.door, x: doorAt[e.door].x, z: doorAt[e.door].y });
      else if (e.type === 'hide') out.push({ what: 'in hiding', spot: e.hide, noisy: nav.hides.find((h) => h.code === e.hide).entry === 'noisy' }, { what: 'cloth', why: 'hide' });
      else if (e.type === 'unhide') out.push({ what: 'out of hiding' }, { what: 'cloth', why: 'out' });
      else if (e.type === 'hunt') out.push({ what: 'hunt starts', who: e.who });
      else if (e.type === 'giveup') out.push({ what: 'hunt ends', who: e.who });
      else if (e.type === 'caught') {
        // the hit lands when it reaches the face: the same seconds as the lunge in game.js (stage.catch)
        const k = cfg.stage.catch;
        out.push({ what: 'scream', who: e.who }, { what: 'catch hit', who: e.who, after: +(k.turn * 0.5 + k.face * (e.who === 'statue' ? k.gutter : k.lunge)).toFixed(3) });
      }
      else if (e.type === 'doors') out.push({ what: 'doors unchain' });
    }
    if (night.done && night.result.reason === 'dawn') out.push({ what: 'dawn', chain: true });
    if (night.done && night.result.reason === 'jobs left broken') out.push({ what: 'dawn', chain: false });
    return out;
  }

  function rulesStep() {
    const h = body.human();
    inputs.push(h);
    workWas = night.jobs.map((j) => j.prog);
    // The push or key press starts the exit several steps before the
    // guard is exposed. Remember the warning the player had at that press.
    if (h.leave && night.P.hidden >= 0 && night.P.exiting <= 0)
      warnedExit = waitingInCover(nightView.coverWait);
    night.tick(h);
    night.C.forEach((c, i) => {
      const p = places[i], q = ruled[i], f = trail[i], [x, z] = night.posOf(c), [nx, nz] = nodePlace(c.node);
      // how far the rules walked it in this step: from point to point, and the change in the part of the next link
      const went = Math.max(0, Math.hypot(nx - f.x, nz - f.z) + (c.budget ?? 0) - f.budget);
      f.x = nx; f.z = nz; f.budget = c.budget ?? 0;
      q.x0 = q.x1; q.z0 = q.z1; q.x1 = x; q.z1 = z; q.b0 = q.b1;
      p.x0 = p.x1; p.z0 = p.z1; p.b0 = p.b1;
      const dx = x - p.x1, dz = z - p.z1, d = Math.hypot(dx, dz);       // d: how far the drawn place is from the rules' place
      const least = !follow || (i === 0 && c.lit) || d <= follow.near ? 0 : follow.least * RULES_DT;
      const may = !follow ? 0 : Math.min(Math.max(went, least) * follow.slack, Math.max(went, topSpeed[i] * follow.most * RULES_DT));
      if (!follow || !c.awake || d <= may) { p.x1 = x; p.z1 = z; }
      else { const k = Math.max(may, d - follow.lag) / d; p.x1 += dx * k; p.z1 += dz * k; }
      // b: how far it has come from where it waited (0 to 1). The Statue does not take a step of it while a light is on it.
      if (c.awake && p.b1 < 1 && !(i === 0 && c.lit)) p.b1 = Math.min(1, p.b1 + RULES_DT / Math.max(RULES_DT, cfg.stage.wakeStep));
      q.b1 = p.b1;
    });
    told = night.told ?? [];
    for (const e of told) story.push({ t: night.t, ...e });
    sounds = soundsOf();
    // A sighting can precede 'hide' in the same step. Keep the confirmed
    // discovery for this stay only, even when the guard goes dark.
    const hidden = night.P.hidden >= 0;
    foundInCover = hidden && (foundInCover || told.some(e => e.type === 'found'));
    // A spotted guard was told to get out. Otherwise only a sighting on
    // the exit itself counts, and only for that particular pursuit.
    const statue = night.C[0];
    if (statueExitHunt && (hidden || statue.ep !== statueExitHunt)) statueExitHunt = null;
    if (foundInCover) warnedExit = false;
    if (warnedExit && !hidden) {
      if (told.some(e => e.type === 'unhide') && statue.sees && statue.mode === 'chase')
        statueExitHunt = statue.ep;
      warnedExit = false;
    }
    const signal = coverSignal(sounds, hidden, foundInCover, night.t);
    nightView.coverWait = signal.wait;
    nightView.coverFaded = signal.faded;
    for (const fn of listeners) fn(sounds, told, session);
    // The scripted player thinks now what it wants for the next step of the rules, so that its body does it in the quarter second
    // before that step, as the simulator's player acts in the step it thinks in. A real player's night has no such head.
    if (brain) night.think();
  }

  // one body step; every fifteenth is also a step of the rules
  function step() {
    if (sub === 0 && !night.done) rulesStep();
    body.step(source.read(body.state, session), nightView);
    sub = (sub + 1) % BODY_PER_RULE;
  }

  // what the body may read of the rules (it never writes)
  const nightView = {
    coverWait: '',
    coverFaded: false,
    get coverGoal() { return coverGoal(session); },
    get P() { return night.P; }, get jobs() { return night.jobs; }, get hideOpen() { return night.hideOpen; }, get nmDone() { return night.nmDone; },
    get roomLit() { return night.roomLit; }, get coolUntil() { return night.coolUntil; }, get F() { return night.F; }, get t() { return night.t; }, R: sim.R,
  };

  // where creature i is drawn, `alpha` of the way through the current body step. A creature that has just woken comes from
  // where the map says it waited to where the rules have it, in stage.wakeStep seconds.
  const ease = (u) => u * u * (3 - 2 * u);
  // how far a picture is between the last two steps of the rules (0 to 1), `alpha` of the way through the current body step
  const between = (alpha) => Math.min(1, (((sub + BODY_PER_RULE - 1) % BODY_PER_RULE) + alpha) / BODY_PER_RULE);
  // The lure's nav node is on the floor behind the desk. Aim the picture
  // at the bell itself, never at the guard or the floor waypoint.
  const bell = noiseAt.N27 && { x: noiseAt.N27.x, z: noiseAt.N27.y };
  function creature(i, alpha, from = places) {
    const c = night.C[i], p = from[i], w = wakeAt[i], k = between(alpha);
    if (!c.awake) return { id: c.id, awake: false, mode: c.mode, lit: c.lit, x: w.x, z: w.y, vx: 0, vz: 0, up: 1, heard: -1 };
    const e0 = ease(p.b0), e1 = ease(p.b1);
    const x0 = w.x + (p.x0 - w.x) * e0, z0 = w.y + (p.z0 - w.y) * e0, x1 = w.x + (p.x1 - w.x) * e1, z1 = w.y + (p.z1 - w.y) * e1;
    return { id: c.id, awake: true, mode: c.mode, lit: c.lit, x: x0 + (x1 - x0) * k, z: z0 + (z1 - z0) * k, vx: (x1 - x0) / RULES_DT, vz: (z1 - z0) / RULES_DT,
      bell: c.i === 2 && bell && c.last === noiseAt.N27.node && !c.ep?.player && (c.mode === 'hunt' || c.mode === 'search') ? bell : null,
      up: 1 - (e0 + (e1 - e0) * k), heard: c.i === 2 && c.heardAt > night.t - 1 ? c.last : -1 };
  }

  // The clock. A night that is not ended by a catch ends at 6 AM: the rules' last step is a quarter second before it (5:59 AM),
  // and the title and the closing words say 6 AM, so the night's record says 6:00 AM too (R81 a). A catch keeps its own time.
  const minuteNow = () => shiftMinute(night.done && night.result.reason !== 'caught' ? Math.max(cfg.night, night.t) : night.t, cfg.night);
  const clockNow = () => minuteText(minuteNow());
  // the rules state, for tests (window.__game.night()) and the tuning panel's log
  function state() {
    const P = night.P, b = body.state, M = night.result;
    return {
      seed, t: night.t, step: night.step, clock: clockNow(), over: night.done, brain,
      result: night.done ? { win: M.win, reason: M.reason, caughtBy: M.caughtBy, endT: M.endT, jobs: M.jobs, faultsAtEnd: M.faultsAtEnd, jobsFixed: M.jobsFixed, hides: M.hides, lightsOn: M.lightsOn, bumps: M.bumps, chases: M.chases, closeCalls: M.closeCalls } : null,
      player: { x: +b.x.toFixed(3), z: +b.z.toFixed(3), eye: +b.eye.toFixed(3), room: roomIds[nav.room[P.node]], pace: P.mode, hidden: P.hidden >= 0 ? nav.hides[P.hidden].code : null, gettingIn: P.entering > 0, gettingOut: P.exiting > 0,
        fixing: P.fixing >= 0 ? night.jobs[P.fixing].code : null, flashlight: P.flash, tablet: P.tablet, cam: b.cam, crouch: b.crouch, holding: b.holding >= 0 ? nav.noise[b.holding].code : null, lit: night.playerLit() },
      creatures: night.C.map((c) => { const [x, z] = night.posOf(c); return { id: c.id, awake: c.awake, wakeAt: c.wakeAt, mode: c.mode, x: +x.toFixed(2), z: +z.toFixed(2), room: roomIds[nav.room[c.node]], lit: c.lit, sees: c.sees, far: c.dP === undefined ? null : +c.dP.toFixed(2) }; }),
      order: night.order.map((i) => night.C[i].id),
      faults: night.jobs.map((j) => ({ code: j.code, room: jobAt[j.code].room, brokeAt: j.brokeAt, fixedAt: j.fixedAt, worked: +j.prog.toFixed(2), secs: j.secs, loud: j.loud })),
      faultsToCome: night.jobTimes.length - night.jobs.length,
      effects: { dark: night.F.dark, haze: night.F.haze, camerasOut: night.F.nocam, pa: night.F.pa, mask: night.F.mask, strobe: night.F.strobe, fireDoors: night.F.fire, water: (night.F.water ?? []).map((r) => roomIds[r]),
        // a fault's pull: the creatures whose round is, while it lasts, the rooms about the fault and not their own (J2, J5, J6, J7, J8)
        pull: night.F.lure.map((rooms, i) => rooms && { who: night.C[i].id, rooms: rooms.map((r) => roomIds[r]) }).filter(Boolean) },
      lit: roomIds.filter((_, r) => night.roomLitEff(r)), resting: roomIds.filter((_, r) => !night.roomLit[r] && night.t < night.coolUntil[r]),
      hides: { open: nav.hides.filter((_, i) => night.hideOpen[i]).map((h) => h.code), shut: nav.hides.filter((_, i) => !night.hideOpen[i]).map((h) => h.code) },
      // the doors that are shut now. The rules have no door a hand opens or shuts: every door stands open, but the corridor's
      // fire doors, which are shut for as long as the fire panel fault (J10) lasts
      doors: { shut: night.F.fire ? nav.doors.filter((d) => d.a === 'corridor' || d.b === 'corridor').map((d) => d.code) : [] },
      sounds, told,
    };
  }

  // The work on fault j (one of night.jobs) as a picture has it, in the rules' seconds: the rules count it a quarter second at a
  // time, and a picture between two of their steps has it between the count before the last step and the count after it, as a
  // creature is drawn between the two places the rules had it at. With no alpha: the count as it stands. A picture only: the
  // count is the rules' own (j.prog), and nothing reads this but the pose of the parts the fix moves (things.js). It is worked
  // out from the night as it stands and the place of the picture in the body step: no clock and nothing random is in it.
  const work = (j, alpha) => { const was = workWas[j.idx] ?? j.prog; return alpha === undefined ? j.prog : was + (j.prog - was) * between(alpha); };

  const session = {
    // A retry before the first alarm still counts, even with no known jobs.
    nightNo, retry,
    night, body, source, seed, brain, cfg, step, state, creature, work, ruledCreature: (i, alpha) => creature(i, alpha, ruled), R: sim.R, roomIds,
    roomName: (o) => map.rooms.find((r) => r.id === o.room)?.name ?? o.room,
    // Use the guard's node on the contact tick, not the hunter's target,
    // the alarm route or the camera position during the lunge.
    get catchRoom() {
      const { reason, catchNode } = night.result;
      if (reason !== 'caught' || !Number.isInteger(catchNode) || catchNode < 0 || catchNode >= nav.room.length) return null;
      return nav.rooms[nav.room[catchNode]]?.name ?? null;
    },
    get sounds() { return sounds; }, get told() { return told; }, get inputs() { return inputs; }, get story() { return story; },
    get coverWait() { return nightView.coverWait; },
    get coverFaded() { return nightView.coverFaded; },
    get statueSawExit() { return !!statueExitHunt; },
    get over() { return night.done; }, get clock() { return clockNow(); }, get minute() { return minuteNow(); },
    // fn(sounds, told, session) is called after every step of the rules: the sound maker's way in
    onStep(fn) { listeners.push(fn); return () => listeners.splice(listeners.indexOf(fn), 1); },
  };
  return session;
}
