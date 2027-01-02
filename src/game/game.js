import { BODY_DT, BODY_HZ, BODY_PER_RULE } from '../core/time.js';
import { SKILLS } from '../sim/night.js';
import { makeBody } from './body.js';
import { loadRulesWorld, openSession } from './session.js';
import { makeKeyboardMouse, wordsOf, byHandOf, atEdgeOf, lightOf } from './input.js';
import { makeBot } from './bot.js';
import { buildCreatures } from '../creatures/standins.js';
import { buildThings } from './things.js';
import { ownThings } from './own.js';
import { buildTablet } from './tablet.js';
import { buildShiftDesk } from './shift-desk.js';
import { makeDirections, makeFirstWarning, makeTabletWarning, makeRouteReminder, noticeInView, coverStatus, coverDeparture, passingWarning, dispatch, pausedWarning, signRoute } from './directions.js';
import { buildDoorSigns } from './door-signs.js';
import { buildScreens, nightReport, sameNotice, leftOut } from './screens.js';
import { makeSettings } from './settings.js';
import { buildTuning } from './tune.js';

// The game: title, start, the night, caught or dawn, and back to the title with the night's report.
// It steps 60 times a second from the fixed clock (step) and is asked for the picture's view once a frame (frame).
//
// opts: scene, camera, renderer, canvas, map, rules, free (the walking grid), navUrl, sightUrl, seed, project (the name),
//       commit, bot (null, or the scripted player's name: it starts the night itself), tune (show the tuning panel), nights (bot: how many)
//       rooms (the contents of data/rooms.json) and finished (the ids of the rooms the page draws as finished rooms): what the
//       rooms draw of the night's things themselves (own.js)
export async function makeGame(o) {
  const { scene, camera, renderer, canvas, map, seed } = o;
  const live = structuredClone(o.rules);                      // the numbers in force; the tuning panel changes these
  const { nav, sight, sim } = o.rulesWorld ?? await loadRulesWorld(o.navUrl, o.sightUrl);
  const body = makeBody({ nav, map, free: o.free, sight, rules: live,
    reachBehind: (b, night) => filler === keys && !renderer.xr.isPresenting &&
      tabletWarning?.needsStatueLight && directions.escapeSwitch(b, night),
  });
  const brain = o.bot && SKILLS[o.bot] ? o.bot : null;
  // Whatever fills the intent (input.js). It can be changed while the game runs: game.setSource(vrSticks) is how a headset takes over.
  // R308: the player's own settings (mouse speed, up and down swapped, loudness), kept in the browser. None for a scripted player
  // and none where the page says so (o.settings === false: the Film setting); then nothing is read and the game is as it was.
  let store = null; try { store = globalThis.localStorage ?? null; } catch { /* a page that may keep nothing */ }
  const settings = brain || o.settings === false || !live.stage.settings ? null : makeSettings(live.stage.settings, store);
  // R431: the number of the thing the LAST PICTURE offered to pick up (the body's `offer` where the prompt was shown), or -1: no
  // pick-up line was in that picture (another prompt, the tablet up on a flat page, no night). The keyboard and mouse read it at
  // the event of a click (input.js). It is put back to -1 where a night starts and where the source changes.
  let shownOffer = -1;
  const keys = brain ? null : makeKeyboardMouse(canvas, {
    changed: () => { if (filler === keys) setSource(keys); },
    offer: () => shownOffer, set: settings ? settings.get : null,
    hide: { spots: body.hides, turn: () => live.stage.hide.turn !== false, lightOff: () => live.stage.hide.lightOff !== false, seconds: () => live.player.hideEnter },
  });
  let filler = brain ? makeBot({ sim, nav, body, skill: SKILLS[brain], rules: live }) : keys, seedNow = seed;
  // R470 (lead mails 956 and 958): a source that takes over a night that is on is not at the start of a night. A new night starts
  // lit, with start(seed) and nothing more. A change of source in a night gives the one that comes start(seed, handoff):
  //   Keep flashlight, tablet, crouch, the body's phase as it is, and the body's phase
  //   at the LAST READ of the source that leaves. The body can turn to 'hidden' in a step that no source has read yet, and the
  //   switching-off in hiding (R86) is made at the read that first sees 'hidden' after 'entering': with phaseWas the source that
  //   comes makes it, as the one that left would have. It is kept here and not asked of a source, so that it holds through two
  //   changes with no body step between them.
  let readPhase = 'free';
  const source = { get name() { return filler.name; }, start(sd) { seedNow = sd; readPhase = 'free'; filler.start?.(sd); }, stop() { filler.stop?.(); }, read: (b, ses) => { readPhase = b.phase; return filler.read(b, ses); } };
  function setSource(next) {
    next ??= keys;
    if (brain || !next?.read) return false;
    if (next !== filler) {
      if (phase === 'night') {
        const { torch, tablet, crouch, phase } = body.state;
        filler.stop?.();
        next.start?.(seedNow, { flashlight: torch, tablet, crouch, phase, phaseWas: readPhase });
      }
      filler = next; shownOffer = -1;
    }
    body.words(wordsOf(filler), byHandOf(filler), atEdgeOf(filler)); screens.source(wordsOf(filler)); tuning?.source(wordsOf(filler));          // the prompts, the title and the tuning panel name this source's keys or buttons
    return true;
  }
  const oak = scene.getObjectByName('sculpture_oak')?.material?.map;
  const wood = scene.getObjectByName('hall_wood')?.geometry;
  const coverMeshes = {
    hall: wood,
    specimens: scene.getObjectByName('hall_plaster')?.geometry,
    lobby: scene.getObjectByName('lobby_wood')?.geometry,
    dock: scene.getObjectByName('dock_wood')?.geometry,
    armour: scene.getObjectByName('armour_wood')?.geometry,
    knight: scene.getObjectByName('armour_metal')?.geometry,
    tent: scene.getObjectByName('armour_plaster')?.geometry,
    corridor: scene.getObjectByName('corridor_wood')?.geometry,
    riser: scene.getObjectByName('corridor_metal')?.geometry,
    plant: scene.getObjectByName('plant_metal')?.geometry,
    rest: scene.getObjectByName('rest_wood')?.geometry,
    office: scene.getObjectByName('office_metal')?.geometry,
    staff: scene.getObjectByName('staff_metal')?.geometry,
    antiq: scene.getObjectByName('antiq_metal')?.geometry,
    paintings: scene.getObjectByName('paintings_metal')?.geometry,
    confessional: scene.getObjectByName('paintings_wood')?.geometry,
    storage: scene.getObjectByName('storage_wood')?.geometry,
    sheets: scene.getObjectByName('storage_plaster')?.geometry,
    // The scaffold moves the room's own cloth, including its inside skin.
    sculpture: scene.getObjectByName('sculpture_cloth'),
    courtCrate: scene.getObjectByName('sculpture_boards'),
    workshop: scene.getObjectByName('workshop_metal')?.geometry,
    altarpiece: scene.getObjectByName('workshop_plaster')?.geometry,
  };
  const creatures = buildCreatures(map, live), things = buildThings({ map, nav, rules: live, body, oak, wood, coverMeshes, rigs: creatures.rigs, lightHand: () => lightOf(filler), firstLight: o.firstLight, portrait: o.portrait, own: ownThings(o.rooms, o.finished ?? [], map, live.stage.switchAt), finished: o.finished ?? [] });
  const tablet = buildTablet({ map, rules: live, renderer, camera }), screens = buildScreens(o.project, live.stage.hide, settings);
  const directions = makeDirections(nav, sim, body, things.grips), signs = buildDoorSigns(map, nav);
  const desk = buildShiftDesk(scene.getObjectByName('office_glow'), live);
  const reminder = makeRouteReminder();
  const tabletKey = () => renderer.xr.isPresenting ? (lightOf(filler) === 'left' ? 'A' : 'X') : 'Tab';
  let route = null, remind = false, listen = null, warning = null, tabletWarning = null;
  scene.add(creatures.group, things.group, tablet.sight, signs.mesh);
  const names = map.creatures.map((c) => c.name), wakeAt = map.creatures.map((c) => ({ id: c.id, awake: false, mode: 'dormant', lit: false, x: c.wake.x, z: c.wake.y, vx: 0, vz: 0, heard: -1 }));
  const { doors } = things;
  const soundListeners = [], screenListeners = [], nights = [];
  let phase = 'title', session = null, nightNo = 0, T = 0, steps = 0, end = null, at = wakeAt, lastLine = '', tuning = null;

  const secs = (n) => n * BODY_DT;
  // every change of screen is told (the title music starts and stops by it)
  const show = (p) => { phase = p; for (const fn of screenListeners) fn(p); };
  // Keep only the alarms that actually rang. A shorter attempt must not
  // forget a later alarm, and no work, movement or pursuit is replayed.
  let knownJobs = [];
  const startNight = () => beginAttempt(false);
  const retryNight = () => beginAttempt(true);
  function beginAttempt(retry) {
    if (phase !== 'title' || (retry && (brain || !nightNo))) return;
    if (!retry) { nightNo++; knownJobs = []; }
    session = openSession({ sim, nav, map, rules: live, seed: (seed + nightNo - 1) >>> 0, body, source, brain,
      nightNo, retry, retryJobs: knownJobs });
    route = directions(body.state, session.night, filler.snapDegrees?.());
    remind = reminder(body.state, session.night, route);
    signs.show(route, body.state.x);
    const tree = nav.hides.findIndex(h => h.code === 'H15');
    const trolley = body.hides.find(h => h.code === 'H9' && session.night.hideOpen[h.i]);
    const riser = body.hides.find(h => h.code === 'H10' && session.night.hideOpen[h.i]);
    const van = body.hides.find(h => h.code === 'H2');
    const dockCover = session.night.hideOpen[van.i] ? van : body.hides.find(h => h.code === 'H1' && session.night.hideOpen[h.i]);
    const backToBox = b => {
      // The guard knows this door from the inside. Don't recommend a
      // different night's box, or a straight return through a display.
      const last = body.hides[session.night.P.hideIdx];
      return route.room === 'armour' && last?.code === 'H11' && body.walkable(b.x, b.z, last.ex, last.ez);
    };
    listen = makeFirstWarning(session.night.hideOpen[tree] ? map.doors.find(d => d.code === 'D16') : null, trolley, riser, backToBox, tabletKey);
    warning = null;
    tabletWarning = makeTabletWarning(listen.escape, directions.toCover, () => filler,
      b => directions.stallEscape(b, session.night.hideOpen));
    const lamp = session.night.C.find(c => c.id === 'lamp');
    session.onStep((s, t, ses) => {
      const inDock = route.room === 'dock';
      warning = listen(s, body.state, ses.night.t, renderer.xr.isPresenting,
        inDock ? dockCover : null, body.state.z >= van.piece.y1, route.code, ses.night.P.statueHold);
      tabletWarning.hear(s, ses.coverWait, lamp.ep?.firstLight === 'room');
      for (const fn of soundListeners) fn(s, t, ses);
    });
    creatures.reset({ vanOpen: dockCover === van, crateOpen: dockCover?.code === 'H1' });
    stood.fill(null); asItWas = null; tablet.reset(); screens.night(); tuning?.opened(session, nightNo);
    desk?.show(session, tabletKey(), route);
    things.chair?.reset();
    things.guideRack?.reset();
    things.restrooms?.reset();
    things.toolTrolley?.reset();
    things.cleaningCart?.reset();
    things.stackedChairs?.reset();
    things.staffChair?.reset();
    things.pottery?.reset();
    things.gallery?.reset();
    things.storage?.reset();
    things.dock?.reset();
    things.dripBucket?.reset();
    things.looseGrate?.reset();
    T = 0; end = null; shownOffer = -1; show('night');
  }
  function endNight() {
    route = null;
    signs.show(null);
    const M = session.night.result;
    if (!brain && M.jobs.length > knownJobs.length) knownJobs = M.jobs.slice();
    lastLine = nightReport(nightNo, session, map.creatures);
    end = { caught: M.reason === 'caught', win: !!M.win, who: ['statue', 'lamp', 'listener'].indexOf(M.caughtBy), yaw0: body.state.yaw, pitch0: body.state.pitch, from: null };
    const report = { night: nightNo, seed: session.seed, win: !!M.win, reason: M.reason, caughtBy: M.caughtBy, endT: M.endT, clock: session.clock, jobs: M.jobs, jobsFixed: M.jobsFixed, order: M.order, shut: M.shut, line: lastLine };
    // Take the light states from the rules at contact. The body may
    // already have read another press, and the lunge hides the tablet.
    if (M.caughtBy === 'statue' || M.caughtBy === 'lamp') {
      // Before entry completes, a catch requires direct sight. After
      // that, use the observation for this hiding place, not current sight.
      const cover = M.catchWhile === 'getting in' ? 'entering'
        : M.catchWhile === 'hidden' ? session.night.C[end.who].foundHideBy : null;
      const { flash, tablet } = session.night.P;
      report.atCatch = { flashlight: flash, cover };
      if (M.caughtBy === 'statue' && !cover && session.statueSawExit) report.atCatch.sawExit = true;
      if (M.caughtBy === 'lamp') {
        report.atCatch.tablet = tablet;
        const hunt = session.night.C[end.who].ep;
        if (!cover && hunt?.leftCover) report.atCatch.leftCover = hunt.leftCover;
        else if (!cover && hunt?.firstLight === 'room') report.atCatch.roomLights = true;
      }
    } else if (M.caughtBy === 'listener') {
      // A catch requires fresh hearing. The guard may already have stopped
      // or the Listener may have turned toward a decoy since that sound.
      const heard = session.night.C[end.who].heardSound;
      const object = body.makers.find(m => m.code === heard && m.kind !== 'lure');
      report.atCatch = object ? { heard, object: object.name } : { heard };
    }
    nights.push(report);
    tuning?.closed(session, nightNo, lastLine);
    source.stop?.();
    T = 0; screens.dot(0); show(end.caught ? 'caught' : 'dawn');
    if (end.caught) { const c = at[end.who]; end.from = [c.x, c.z]; }
    if (end.caught && end.who === 0) end.pose = creatures.contactPose();
  }
  function toTitle() {
    T = 0; show('title'); at = wakeAt; creatures.reset(); tablet.reset();
    screens.black(0); screens.hidden(0); screens.words('', 0);
    screens.title(lastLine, startNight, nights.at(-1), brain ? null : retryNight);
    if (brain && nightNo < (o.nights ?? 1)) startNight();
  }

  // For tests only (R111): a creature's stand-in stood at a place, facing a point, for the checks that need one in a view (each
  // creature at 3 m and at 6 m in the view of every hiding spot). It is drawn as the night draws one that stands in one place:
  // it sways, the Lamplighter's lamp burns, the Listener's ears sweep. It does not hunt and does not catch: only a creature the
  // rules have not yet woken can be stood, and its wake is put off past the end of the night, so the rules never move it and
  // never have it anywhere but where it waits (they are not told of the stood place: nothing hears it, no camera lists it, and
  // the stood Statue sways under a flashlight too). stand(id) with no place lets it go: it is drawn where it waits again, and
  // stays asleep for the rest of that night. The Statue is let go as the night had it (ruled Dec 14, 4:28 AM MT): while it waits it
  // holds still on its plinth in plain view, and a Statue that had been stood kept the turn and the sway it was last drawn with, so
  // that a view with the plinth in it had no one picture without the creature. Its turn and every joint are kept at the first
  // stand and put back when it is let go. The other two are not drawn while they wait: there is nothing of theirs to put back.
  // id: 0, 1, 2 or 'statue', 'lamp', 'listener'. Gives true when it stands (or was let go).
  const stood = [null, null, null]; let asItWas = null;
  function stand(id, x, z, faceX, faceZ) {
    const i = typeof id === 'number' ? id : ['statue', 'lamp', 'listener'].indexOf(id === 'lamplighter' ? 'lamp' : id);
    if (phase !== 'night' || !(i >= 0 && i <= 2)) return false;
    if (!Number.isFinite(x) || !Number.isFinite(z)) { if (i === 0 && stood[i]) { asItWas?.(); asItWas = null; } stood[i] = null; return true; }
    const c = session.night.C[i]; if (c.awake) return false;
    if (i === 0 && !stood[i]) asItWas = creatures.keep(i);
    c.wakeAt = 1e9; stood[i] = { x, z };
    if (Number.isFinite(faceX) && Number.isFinite(faceZ)) creatures.face(i, faceX - x, faceZ - z);
    return true;
  }
  const standing = (c, i) => (stood[i] ? { ...c, awake: true, lit: false, x: stood[i].x, z: stood[i].z, vx: 0, vz: 0, up: 0 } : c);

  // one body step
  function step() {
    steps++; T++;
    if (phase === 'night') {
      session.step();
      things.chair?.step(body.state, session.night.nmDone);
      things.guideRack?.step(body.state, session.night.nmDone);
      things.restrooms?.step(session.night.nmDone);
      things.toolTrolley?.step(session.night.nmDone);
      things.cleaningCart?.step(session.night.nmDone);
      things.stackedChairs?.step(session.night.nmDone);
      things.staffChair?.step(session.night.nmDone);
      things.pottery?.step(body.state.steps);
      things.gallery?.step(session.night.nmDone);
      things.storage?.step(session.night.nmDone);
      things.dock?.step(session.night.nmDone);
      things.dripBucket?.step(session.night.nmDone);
      things.looseGrate?.step(session.night.nmDone);
      at = [0, 1, 2].map((i) => standing(session.creature(i, 1), i));
      const h = at[2].heard >= 0 ? [nav.x[at[2].heard], nav.y[at[2].heard]] : null;
      const b = body.state;
      // The late patrol follows the museum clock, even after a long light hold.
      // Only a pursuit needs the guard's eye position. Never supply it in cover.
      creatures.step(at, h, b.phase === 'free' ? [b.x, b.eye, b.z] : null, session.minute);
      const escaping = tabletWarning.escaping;
      const escape = escaping ? tabletWarning.onFoot(b, tabletKey) : listen.onFoot(b, tabletKey);
      if (escape !== undefined) warning = escape ?? { waiting: true };
      route = directions(b, session.night, filler.snapDegrees?.(), tabletWarning.needsStatueLight, warning?.holdStill);
      remind = reminder(b, session.night, route, warning?.resume, escaping);
      const key = tabletKey();
      const panel = tabletWarning.panel(b, key, route);
      signs.show(signRoute(route, warning, panel, session.coverWait, escaping), b.x);
      tablet.step({ on: b.tablet, cam: b.cam, session, route, key, ...panel,
        clearAim: tabletWarning.clearAim(b), stageEnd: filler.handStageEnd });
      if (session.over) endNight();
      return;
    }
    if (phase === 'caught') {
      // it is in your face: the others keep moving, the one that has you does not wait for the rules
      const c = live.stage.catch, t = secs(T);
      creatures.step(at.map((a, i) => (i === end.who ? { ...a, lit: i === 0 && lunge(t).beam, vx: 0, vz: 0 } : { ...a, vx: 0, vz: 0 })), null);
      tablet.step({ on: false, cam: 0, session });
      if (t >= c.turn + c.face + c.black) toTitle();
      return;
    }
    if (phase === 'dawn') {
      const d = live.stage.dawn, t = secs(T);
      creatures.step(at.map((a) => ({ ...a, vx: 0, vz: 0 })), null);
      tablet.step({ on: false, cam: 0, session });
      if (t >= d.doors + d.words) toTitle();
      return;
    }
    creatures.step(at, null);                                  // the title: the building waits
  }

  // The lunge of a catch, s seconds in: how far it has come (k, 0 to 1), whether the beam is on, and the time its shake runs on.
  // The Statue never moves in the light (kit/13, item 5): its beam gutters, and it comes only in the dark between flickers.
  function lunge(s) {
    const c = live.stage.catch, t0 = c.turn * 0.5, k = (len) => Math.min(1, Math.max(0, (s - t0) / len));
    if (end.who !== 0) return { k: k(c.face * c.lunge), beam: true, t: s };
    const len = c.face * c.gutter, slot = len / c.flickers, n = Math.floor((s - t0) / slot), into = (s - t0) / slot - n;
    if (s < t0) return { k: 0, beam: true, t: 0 };
    if (n >= c.flickers) return { k: 1, beam: true, t: len };                    // it is here, and the light is back on it
    const dark = into >= c.lit;                                               // each flicker: a moment of light, then dark
    const done = (n + (dark ? (into - c.lit) / (1 - c.lit) : 0)) / c.flickers;
    return { k: done, beam: !dark, t: done * len };
  }
  // The catch, while it is on the screen (null at any other time). who: 'statue', 'lamp' or 'listener'; name: its name; from: [x, z],
  // where it stood when it caught you; far: how far that was from you (m); since: seconds into the catch; k: 0 to 1, how far its
  // lunge has come; beam: is the flashlight on it (the Statue's gutters); black: has the picture gone black
  function caught() {
    if (phase !== 'caught' || !end?.from) return null;
    const c = live.stage.catch, s = secs(T), l = lunge(s), b = body.state;
    return { who: ['statue', 'lamp', 'listener'][end.who], name: names[end.who], from: [+end.from[0].toFixed(2), +end.from[1].toFixed(2)], far: +Math.hypot(end.from[0] - b.x, end.from[1] - b.z).toFixed(2),
      since: +s.toFixed(3), k: +l.k.toFixed(3), beam: l.beam, black: s > c.turn + c.face };
  }
  const turn = (a, b, k) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return a + d * k; };
  // the view for this picture. alpha: how far between the last two body steps
  function frame(alpha, headYaw, repair = null) {
    const t = secs(steps) + alpha * BODY_DT, b = body.state;
    desk?.show(phase === 'title' ? null : session, tabletKey(), route);
    let v = body.view(alpha, t);
    // R452 (lead 956): the floor mist of the climate fault is told once a picture, before anything else is drawn, whatever the
    // screen. on: the rules' own haze (J3, night.F.haze) and a night being played; off on the title, at a catch, at dawn, at the
    // repair and in a new night, in the very next picture. t: the game's seconds at this picture. since: the seconds since the
    // rules step that broke it, counted in body steps (T is the night's body steps; the rules step on the first of every
    // BODY_PER_RULE) and alpha, so it starts from nothing on that step and runs on evenly whatever the display's rate. No clock.
    const hazy = phase === 'night' && !!session.night.F.haze, j3 = hazy ? session.night.jobs.find((j) => j.code === 'J3' && j.fixedAt < 0) : null;
    o.floorMist?.({ on: hazy, t, since: j3 ? session.night.t - j3.brokeAt + (Math.max(0, T - 1) % BODY_PER_RULE + alpha) * BODY_DT : 0 });
    if (phase === 'title') {
      screens.pictured();                                    // R421: a picture of the title is drawn (screens.js: when a key starts a night)
      v = { t, pos: [map.start.x, live.hand.eye, map.start.y], yaw: Math.PI + Math.sin(t * 0.1) * 0.5, pitch: 0, fov: live.hand.fov, torch: { on: true, yaw: 0, pitch: 0 } };
      creatures.place(at); if (session) things.show(session, session.night.t, 0); else things.before();
      return v;
    }
    const nt = session.night.t + (phase === 'night' ? 0 : secs(T));
    const drawn = phase === 'night' ? [0, 1, 2].map((i) => standing(session.creature(i, alpha), i)) : at;
    creatures.place(drawn, phase === 'night' ? b.statueHold : null);
    // who walks now, for the leaves of the fire doors: the player where the eye is, and each creature that is awake where it is drawn.
    // R305: the two hands of a source that tells where they are (a headset) are two more: a hand pushes a leaf as a walker does and
    // no more. The left hand is the intent's `hand`, the right the place its `beam` is held from (input.js); keys give neither.
    const bs = body.state, hands = phase === 'night' ? [['left hand', bs.hand], ['right hand', bs.beamFrom]].filter(([, p]) => p).map(([id, p]) => ({ id, x: p[0], z: p[2] })) : [];
    const escape = phase === 'dawn' && end.win ? Math.min(1, secs(T + alpha) / live.stage.dawn.doors) : 0;
    things.show(session, nt, escape, [{ id: 'player', x: v.pos[0], z: v.pos[2] }, ...hands, ...drawn.map((c, i) => ({ id: i, x: c.x, z: c.z, awake: c.awake })).filter((c) => c.awake)], t, phase === 'night' ? alpha : undefined, repair);
    // R416: on a flat page the timed line stands clear of the tablet held up in front of the view (screens.js, clearOf). A headset's
    // view is left as it was: there the tablet covers nothing.
    screens.clearOf(phase === 'night' && !renderer.xr.isPresenting ? tablet.top() : null);
    if (phase === 'night') tablet.draw({ scene, hiding: (sees) => o.hideFromCameras?.(sees) ?? [], around: (on) => { creatures.onCamera(on, tablet.sight.color); o.cameraPicture?.(on); } });
    // with the tablet held up in front of a flat view the hand's words are not shown: the tablet covers what they are about (R51).
    // The hand still does what it did: the rules let a tablet be up while a switch is pressed. In a headset the tablet covers nothing.
    // R396 B: the timed line is left out of the picture while the prompt shown in it says the same (screens.js, sameNotice). The
    // body's own prompt, said and saidUntil are as they were; with no prompt shown the timed line shows alone.
    // R426: with the tablet up in a headset the reason a hiding spot is shut is left out, as prompt and as timed line (screens.js, leftOut)
    const gone = leftOut({ headset: renderer.xr.isPresenting, tablet: b.tablet, focus: b.focus, saidAbout: b.saidAbout });
    const prompt = phase === 'night' && !(b.tablet && !renderer.xr.isPresenting) && !gone.prompt ? b.prompt : '';
    const saidNow = phase === 'night' && b.steps < b.saidUntil && !gone.said ? b.said : '';
    // A prop can come into reach between two sound ticks. Keep the turn
    // while moving past it, never over the grip at the end of the run.
    const teaching = warning && !warning.resume && b.phase === 'free' && !b.tablet && (!prompt || passingWarning(b, warning));
    const candidate = phase !== 'night' || saidNow || warning?.waiting ? null
      : teaching ? warning : dispatch(session, b, route, tabletKey(), remind, filler.dragHint,
        tabletWarning.holdsStatue(b, route, drawn[0], body.clearLine));
    const notice = noticeInView(b, headYaw ?? v.yaw, drawn, candidate, tablet.group.visible, body.clearLine, live.flash.range);
    // Only replace a passing label if the turn actually made it to the
    // screen. A nearby creature or a raised tablet can veto the reminder.
    // In VR the free hand can still take the prop by its handle. Desktop
    // has a separate line and needs a visible offer for a click to work.
    const overPickup = renderer.xr.isPresenting && !notice?.keepPrompt &&
      (notice?.cover || notice?.carpet || notice?.route || notice?.light) && b.offer >= 0;
    // A close hunter clears the warning, not the danger. Don't replace
    // it with a detour, a request for light or a suggestion to ring the bell.
    const overMarker = (teaching && (warning.flee || warning.holdStill || warning.retreat)) || (notice && !notice.keepPrompt &&
      (b.focus?.kind === 'switch' || (notice.route && b.focus?.kind === 'hide' && b.phase === 'free')));
    // A fresh alarm already names the fault. Only yield the heading if
    // that notice actually got through, never the exit or a missed grip.
    const inside = b.phase === 'hidden' && coverStatus(prompt);
    const exitOnly = notice && inside?.exit;
    const promptShown = overMarker || overPickup ? '' : exitOnly || prompt;
    const departure = inside && promptShown && !notice && !saidNow && !session.coverWait &&
      !b.tablet && !tablet.group.visible ? coverDeparture(inside, route, session.coverFaded) : null;
    // Keep the clock and alarm glass clear. A hand action, hunter warning,
    // repair confirmation or a view through a locker has its own placement.
    const byDesk = !!notice && !teaching && !notice.repair && b.phase === 'free' &&
      route.room === 'office' && desk?.facing(b.x, b.z, headYaw ?? v.yaw);
    screens.prompt(promptShown, departure);
    screens.say(sameNotice(saidNow, promptShown) ? '' : saidNow || notice?.text || '', notice, byDesk, v.pitch);
    shownOffer = promptShown !== '' ? b.offer : -1;                                            // R431: what this picture offers to pick up
    const covered = phase === 'night' && b.phase !== 'free';
    screens.hidden(covered ? (b.phase === 'hidden' ? 1 : 0.6) : 0, covered ? body.hides[b.hidden]?.kind : undefined,
      covered && things.physicalCover(b.hidden));
    if (phase === 'caught') {
      const c = live.stage.catch, s = secs(T) + alpha * BODY_DT, who = end.who, eye = v.pos;
      const face = Math.atan2(-(end.from[0] - eye[0]), -(end.from[1] - eye[2])), k = Math.min(1, s / c.turn);
      const l = lunge(s);
      v.yaw = turn(end.yaw0, face, k); v.pitch = end.pitch0 * (1 - k); v.torch.on = l.beam;      // the light catches it
      if (s <= c.turn + c.face) creatures.lunge(who, end.from, eye, face + Math.PI, l.k, l.t, l.beam, renderer.xr.isPresenting ? c.weaveHeadset ?? c.weave : c.weave, c.turn > 0 ? Math.min(1, s / (c.turn * 0.5)) : 1, end.pose);
      else creatures.dark();                                                              // the black: the flashlight's spill goes out with the picture
      screens.black(s > c.turn + c.face ? 1 : 0);
    }
    if (phase === 'dawn') {
      const d = live.stage.dawn, s = secs(T) + alpha * BODY_DT;
      // The eye stays on the threshold, not on the tumbling lock. Hold
      // the opening in daylight before fading back to the report.
      v.pos = [doors.x, live.hand.eye, doors.z - 3.75]; v.yaw = Math.PI; v.pitch = -0.08; v.torch.on = true;
      const fadeAt = d.doors + (end.win ? d.words * 0.34 : 0);
      screens.black(Math.min(1, Math.max(0, (s - fadeAt) / 0.8)) * 0.85);
      screens.words(end.win ? '6 AM. The chain drops from the front doors.' : '6 AM. The doors stay chained: something is still broken.', s > d.doors * 0.35 ? 1 : 0);
    }
    return v;
  }

  function walkUp(m) {
    for (const add of [0.4, 0.7, 1.0]) for (let k = 0; k < 48; k++) {
      const a = k * Math.PI / 24, cx = Math.cos(a), cz = Math.sin(a), r0 = m.knock + add;
      if (!body.ok(m.x + cx * r0, m.z + cz * r0)) continue;
      let r = r0; while (r > 0.02 && body.ok(m.x + cx * (r - 0.02), m.z + cz * (r - 0.02))) r -= 0.02;
      if (r <= m.knock - 0.04) return [+(m.x + cx * r0).toFixed(3), +(m.z + cz * r0).toFixed(3)];
    }
    return null;
  }

  screens.title('', startNight);
  if (o.tune !== false) tuning = buildTuning({ live, base: o.rules, show: !!o.tune, project: o.project, commit: o.commit, get session() { return session; }, get night() { return nightNo; }, seed });
  if (keys?.mouse.free) setSource(keys);          // R393: a page that has no mouse to take says so from the first title on
  if (brain) startNight();

  // R99. A hiding spot lies inside its piece of furniture, which is drawn as a closed block that casts shadows: a flashlight put
  // on again inside it lit nothing outside. While the body is in a hiding spot (or on its way in or out) and the flashlight is
  // inside that block, the flashlight that is drawn stands on the line from the spot to its look point (the way out, or the map's
  // own: R116), stage.hide.lightPast metres past the block's face, at the height it is held at and pointing as it pointed. What
  // the rules are told is not changed.
  // blocks: the pieces of the map's furniture a spot is inside of and its way out is not (a roof slab covers both).
  const inPiece = (f, x, z, m = 0) => f.shape === 'circle' ? Math.hypot(x - f.cx, z - f.cy) <= f.r + m : x >= f.x0 - m && x <= f.x1 + m && z >= f.y0 - m && z <= f.y1 + m;
  const lightOut = body.hides.map((h) => {
    const blocks = map.furn.filter((f) => inPiece(f, h.x, h.z) && !inPiece(f, h.ex, h.ez)), len = Math.hypot(h.lx - h.x, h.lz - h.z);
    if (!blocks.length || len < 1e-6) return null;
    const ux = (h.lx - h.x) / len, uz = (h.lz - h.z) / len;
    let face = 0; for (let d = 0; d <= len; d += 0.01) if (blocks.some((f) => inPiece(f, h.x + ux * d, h.z + uz * d))) face = d;
    return { blocks, x: h.x, z: h.z, ux, uz, face, len };
  });
  // pos: where the flashlight is held (a THREE.Vector3); it is moved in place. True when it was moved.
  function flashlightOut(pos) {
    const past = live.stage.hide.lightPast, b = body.state;
    if (phase !== 'night' || b.phase === 'free' || !(past >= 0)) return false;
    const o = lightOut[b.hidden]; if (!o || !o.blocks.some((f) => inPiece(f, pos.x, pos.z, 0.05))) return false;
    const d = Math.min(o.len, o.face + past); pos.x = o.x + o.ux * d; pos.z = o.z + o.uz * d;
    return true;
  }

  return {
    step, frame, start: startNight, retry: retryNight, flashlightOut,
    get phase() { return phase; }, get session() { return session; }, get nights() { return nights; },
    // Use the same confirmation even with the tablet down.
    get beamHoldingStatue() { return phase === 'night' && tabletWarning.statueChasing && body.state.statueHold === 'beam'; },
    // the rules state of the night in play (or of the last one), with where the game is
    state() { return session ? { phase, night: nightNo, caught: caught(), ...session.state() } : { phase, night: 0 }; },
    caught,
    pauseWarning(view) { return pausedWarning(view, warning, tabletWarning, body.state); },
    // what is on the screen in words, for tests
    screen() { return { phase, night: nightNo, nights, offer: shownOffer, route: route && { ...route }, ...screens.text(), creatures: creatures.rigs.map((r) => ({ name: r.root.name, shown: r.root.visible, at: r.root.position.toArray().map((x) => +x.toFixed(2)) })), desk: desk?.words() ?? null, tablet: tablet.group.visible, tabletWords: tablet.words(), tabletTiles: tablet.group.visible ? tablet.tiles() : null, tabletFace: tablet.face(), feed: { ...tablet.cost } }; },
    log: () => tuning?.log() ?? null,
    // for tests: where every thing the hand can use is, and a way to stand the player in front of one (body.put)
    places: () => ({
      switches: body.switches.map((o) => ({ i: o.i, room: o.room, x: o.x, z: o.z, node: [nav.x[o.node], nav.y[o.node]] })),
      hides: body.hides.map((o) => ({ i: o.i, code: nav.hides[o.i].code, name: o.name, posture: o.posture, eye: o.eye, roof: o.roof, cover: o.cover, coverGoneWhenShut: o.coverGoneWhenShut, x: o.ex, z: o.ez, spot: [o.x, o.z], look: [o.lx, o.lz], node: [nav.x[o.node], nav.y[o.node]] })),
      faults: body.jobs.map((o) => ({ code: o.code, what: o.what, fix: o.fix, room: o.room, x: o.wx, z: o.wz, node: [nav.x[o.node], nav.y[o.node]] })),
      // from: a place to start a straight walk at the thing from, that ends near enough to knock it (null if there is none)
      // drawn: how it is drawn now ('standing', 'fallen' once knocked (R69), 'broken', 'in the hand', 'where it landed')
      // pieces: null until broken; then { as: 'shape', 'glass', 'stemware' or 'patch', at: [x, y, z] }
      // on, shardsOn: how high it stands at home and how high its pieces lie there once broken (R232: the map's `on` and `shards`, else its furniture's top)
      // tall, air (R413): how high what is drawn for it stands, in metres; is it in the air now (the body's list of flights)
      // as: things.js's drawing, e.g. 'glasses' for the salver. hand: null, or the grip position and what it carries
      hand: things.hand(), chair: things.chair?.state() ?? null,
      guideRack: things.guideRack?.state() ?? null,
      restrooms: things.restrooms?.state() ?? null,
      toolTrolley: things.toolTrolley?.state() ?? null,
      cleaningCart: things.cleaningCart?.state() ?? null,
      stackedChairs: things.stackedChairs?.state() ?? null,
      staffChair: things.staffChair?.state() ?? null,
      pottery: things.pottery?.state() ?? null,
      gallery: things.gallery?.state() ?? null,
      storage: things.storage?.state() ?? null,
      dock: things.dock?.state() ?? null,
      deliveryVan: things.deliveryVan?.state() ?? null,
      dripBucket: things.dripBucket?.state() ?? null,
      looseGrate: things.looseGrate?.state() ?? null,
      // covers (R396): of each hiding spot whose covering is the night's own: [{ code, cover, pieces, drawn: [[x, y, z], ...] as the mesh has them now }]
      covers: things.covers(), tree: things.tree?.state() ?? null,
      sheetedTrolley: things.sheetedTrolley?.state() ?? null,
      coverDoors: Object.fromEntries(Array.from(things.coverDoors.values(), d => [d.code, d.state()])),
      // leaves: the leaves of the fire doors as drawn now: [{ code, shown, x, z, push, degrees: [west, east] }]
      leaves: things.leaves(),
      // grips: R300, the parts of the faults that the fix moves: [{ code, body, kind, at: [x, y, z], value, progress, back, lo, hi, inTurn }] (back: the part goes out again by itself; lo, hi: its share of the fault's count; inTurn: the count is in its share now, R369)
      grips: things.grips().map((g) => ({ ...g, at: g.at.slice() })),
      // boots: R331, the lamps of the faults that the night lights: [{ code, body, mesh, shown, found, lit (0 dark, 1 lit), glows, strength, built, alsoWornBy }]
      boots: things.boots(),
      // tellLight: { code, at, strength, colour, reach, hand, marks }. The shared repair lamp may follow a grip (hand).
      // At the sink and phone it fades out if no other fault needs it; the green mark stays.
      tellLight: things.tellLight(),
      // glass: the glass of the leaves: { found, shows (0 to 1, how much of it shows now), built }
      glass: things.glass(),
      // dome: the dome of the roller door alarm (R292): { shown, glow (0 as built, else 0 to 1), glows, strength, built, light, alsoWornBy, sameNameOtherObject }
      dome: things.dome(),
      // crate: the Listener's crate (R293): { room, shape, body, shut (true or false as the night has it; null where the page does not hold both shapes) }
      crate: things.crate(),
      // cameras: the red light of each camera (R202): [{ code, on, as ('the night\'s light under its box' or 'a flat mark on the room\'s own camera'), at: [x, y, z], size }]
      cameras: things.cameras(),
      makers: body.makers.map((o) => ({ i: o.i, code: nav.noise[o.i].code, kind: o.kind, name: o.name, takes: o.takes, x: o.x, z: o.z, y: o.y, canThrow: !!o.canThrow, knock: o.knock, take: o.take, from: walkUp(o), tall: o.tall, air: o.air, drawn: things.drawn(o.i), as: things.as(o.i), on: things.on(o.i).stands, shardsOn: things.on(o.i).shards, pieces: things.pieces(o.i) })),
    }),
    // for tests only: one rules number, set as the tuning panel sets it (and written in its log). A night made this way is not a balanced night.
    // for tests only. One rules number; or `hide.H2.eye`: a hiding spot's own eye height (R251), which is the map's and not a rules number
    set: (path, value) => { const h = /^hide\.(H\d+)\.eye$/.exec(path); if (h) return body.hideEye(h[1], value); if (!tuning) return false; tuning.apply(path, value, 'by a test'); return true; },
    put: (x, z, faceX, faceZ, faceY) => phase === 'night' && body.put(x, z, faceX, faceZ, faceY),
    // for tests only: where the view points
    look: () => ({ yaw: body.state.yaw, pitch: body.state.pitch }),
    // for tests only: leaves creature i (0 the Statue, 1 the Lamplighter, 2 the Listener) out of every picture, or puts it back
    leaveOut: (i, out = true) => creatures.leaveOut(i, out),
    // for tests only: the tablet's camera picture is drawn again with the next picture, in a held night too (see tablet.js again)
    feedAgain: () => tablet.again(),
    // for tests only (R111): stands a creature's stand-in at a place, facing a point; it neither hunts nor catches (see `stood` above)
    stand,
    // for tests only: every number of the night's boxes as they are drawn now (things.js: the mesh of all the things and the mesh of the
    // noise makers; of each, the place of every copy, its colour, its glow), so that a test can show that a change draws the same boxes
    boxes: () => { const f = (m) => [Array.from(m.instanceMatrix.array), Array.from(m.instanceColor.array), Array.from(m.geometry.getAttribute('glow').array)]; return [f(things.boxes.all), f(things.boxes.makers)]; },
    // for tests only: own(lines) puts a record of what the rooms draw themselves on in place of the one the page was made with
    // ({ by: [[code, line], ...], fittings } as own.js gives it; null: no room draws a thing); own() alone asks. Answers what the night
    // leaves to the rooms now: { things: the codes, fittings: by room }
    own: (lines) => { if (lines !== undefined) things.leaveTo(lines && { by: new Map(lines.by), fittings: lines.fittings }); return things.owned(); },
    // fn(sounds, told, session) after every step of the rules, for every night: the sound maker's way in (see src/game/SOUNDS.md)
    onSounds(fn) { soundListeners.push(fn); },
    // fn(phase) at every change of screen ('title', 'night', 'caught', 'dawn'), and once now with the screen that is up
    onScreen(fn) { screenListeners.push(fn); fn(phase); },
    // the tuning panel without the page (R46), or null when none was made (tune=0): rows() is what it shows, apply(path, value) sets one number as a
    // hand at the panel does, preset('easy' | 'balanced' | 'hard') and firstNight(true | false) are its buttons, show(true | false) shows or hides it
    // save() saves the night's log as the panel's button does and gives back the line under the button (R77)
    get tuning() { return tuning ? { rows: tuning.rows, apply: (path, value) => tuning.apply(path, value), preset: tuning.usePreset, firstNight: tuning.setFirstNight, hideTurn: tuning.setHideTurn, hideLightOff: tuning.setHideLightOff, show: tuning.show, save: tuning.save } : null; },
    source, setSource, body, creatures, things, tablet, screens, live, BODY_HZ,
    get keyboard() { return filler === keys ? keys : null; },
    // R308: the player's own settings, or null (a scripted player, the Film setting): { get(), first(), set(name, value), step(name, dir), onChange(fn), rows() }
    settings,
    // R393, for tests: the keyboard and mouse's own account of the mouse, or null (a scripted player): { free (the view is turned by a
    // drag with the left button: the page may not take the mouse), can, had, refused, locked, dragging }
    get mouse() { return keys ? keys.mouse : null; },
  };
}
