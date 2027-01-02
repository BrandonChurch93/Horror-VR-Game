import * as THREE from 'three';
import { rejoin } from '../world/joined.js';
import { BODY_DT } from '../core/time.js';
import { statueTilt } from '../creatures/statue.js';
import { atTicketBell, coverStatus, DISPATCH_BREAK } from '../game/directions.js';
import { LOUD_ENTRY, wordsOf } from '../game/input.js';
import { pauseInfo } from '../game/pause.js';
import { makeSession } from './session.js';
import { makeInput, makeSource, titleControls } from './input.js';
import { makeBody } from './body.js';
import { makeHands } from './hands.js';
import { facingFixedPanel, makeWords, promptLens, raisedPrompt } from './words.js';
import { makeTune } from './tune.js';
import { makeSettings } from './settings.js';
import { makeVeil } from './veil.js';
import { makeHide } from './hide.js';
import { makeFix } from './fix.js';
import { makeWay } from './way.js';
import { makeHeadsetProbe } from './probe.js';
import { tick, share } from '../core/pace.js';
import { XR, readOptions } from './numbers.js';
import sightUrl from '../../data/sight.u8?url';
import SHOW from '../../config/showcase.json';

// The game in VR. src/main.js calls installXR() once in live play (its HOOKS block) and asks frame() at the top of its
// loop: while a headset session runs, frame() steps the night, draws both eyes and answers true, and the flat game's
// own stepping and drawing are skipped. Nothing here runs in capture mode: a recorded frame never passes through this file.
//
// VR is one more source for the game's input interface (input.js here, src/game/input.js there) and one more camera.
// It decides nothing about the night: the game's body walks, the game picks what a hand acts on, the rules answer.
//
// o: what main.js hands over:
//   renderer, scene, camera, clock     three's renderer, the scene, the flat game's camera, the fixed-step clock
//   setTier(name), tier()              the Play setting: VR is drawn by the path `direct` (the setting `quest`)
//   applyView(view)                    places the flashlight and the dust for one instant
//   game                               src/game/game.js: step, frame, start, phase, setSource, body, screens, creatures, tablet, things, live
//   free, grid, speeds                 the free grid and its size, the paces from the rules
//   note                               the line of text at the foot of the page

const TAU = Math.PI * 2;
const turnTo = (a, b, k) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * k; };

export function installXR(o) {
  const { renderer, scene, camera, clock } = o, G = o.game, gb = G.body, live = G.live;
  const session = makeSession({ renderer, scene, camera });
  let tierBefore = null;
  readOptions();
  const input = makeInput(), wish = input.wish;
  const body = makeBody({ free: o.free, sight: null, grid: o.grid, speeds: live.player, share: live.hand.crouch / live.hand.eye });
  // which things cannot be seen over (walls, tall cases); until it is read, whatever is not free to walk counts as a wall
  fetch(sightUrl).then((r) => r.arrayBuffer()).then((b) => body.setSight(new Uint8Array(b))).catch(() => {});
  const fix = makeFix({ scene, game: G });                                           // the faults a hand does itself: the piece it moves, drawn in the headset only
  const words = makeWords({ scene, hides: gb.hides });
  const veil = makeVeil(camera);
  const lid = lidFor(scene, rejoin);
  const fit = catchFit();
  // the dark of a hiding spot, standing in the world. What the eyes get in there is the game's (`stage.hide` in config/rules.json,
  // the numbers the page reads: src/game/screens.js): how black the pane is, how high the opening, and each kind's own when `byKind` is on
  const hide = makeHide({ scene, view: (kind) => {
    const h = live.stage?.hide ?? {}, v = (h.byKind && h.views?.[kind]) || h, band = Array.isArray(v.band) && v.band.length === 4 && v.band.every(Number.isFinite) ? v.band : null;
    return { dim: Number.isFinite(v.dim) ? v.dim : XR.hide.dim, band, upright: !!v.upright, fov: Number.isFinite(live.hand?.fov) ? live.hand.fov : 75 };
  } });
  const way = makeWay({ scene, game: G, lookOut: (h) => hide.lookOut(h) });           // hiding by hand: the edge a hand takes at a spot, outside and inside
  const hands = makeHands({ rig: session.rig, game: G, holdsRepair: fix.holds, heldPart: fix.heldPart, buttonReach: fix.buttonReach, plugReach: fix.plugReach,
    holdsCover: way.holds, barGrip: way.barGrip, barBounce: way.barBounce });
  hands.noThingAt((f) => f.kind === 'hide' && way.absent(f.o, !!f.open));              // (R396) the coats or the curtain away on a shut night: the hand is near no thing there
  const tune = makeTune({ scene, tuning: () => G.tuning });                          // the game's tuning panel on a board (A and B held together)
  // The player's own settings, on a board at the title (settings.js; the lead's mail 249): how the view turns, the darkened edge,
  // the buzz, which hand holds the flashlight, seated or standing. Two of them need something done here when they change:
  //   the hand of the flashlight   the game is given the source again, so that the title and the prompts name the hands as they are now
  //   seated or standing           the rig is raised (or put back) at one go, under the black of a cut
  let seatHead = null;       // the head's height over the floor at the moment the seat was taken, m
  const takeSeat = () => {
    const seated = XR.seat.mode === 'seated';
    seatHead = seated ? body.state.head.y : null;
    body.seat(seated ? Math.min(XR.seat.most, Math.max(0, live.hand.eye - body.state.head.y)) : 0);
  };
  const settings = makeSettings({ scene, seat: () => ({ by: body.state.seat, head: seatHead }),
    on: (key) => { if (key === 'light' && mine) G.setSource(source); if (key === 'seat') { takeSeat(); cutNow(); } } });
  const torch = scene.children.find((c) => c.isSpotLight);   // the game's flashlight, read back by the check only
  // the probe's walk in the headset, on a probe page (R62, probe.js): there the page's loop never runs, and frame() below is never asked
  const probe = makeHeadsetProbe({ renderer, scene, camera, session, words, applyView: o.applyView, tier: o.tier, drawn: () => doors() });

  // counts, for the check and for the cuts
  const n = { pictures: 0, steps: 0, nightSteps: 0, titleSteps: 0, caughtSteps: 0, cuts: 0, started: 0,
    seats: 0, seatsSeen: 0,     // pictures in which the rig's rise for a seated player changed (the settings board), and those of them that were not wholly black
    lifts: 0, liftsSeen: 0,     // (R250) pictures in which the rig's height for a hiding spot changed, and those of them that were not wholly black
    lightUnder: 0, beamUnder: 0 };   // in a hiding spot: pictures in which the flashlight's light was put under the game's floor, and steps in which the rules were given a beam from under it
  let placed = false, phaseWas = null, cut = 0, mine = false, caughtFrom = null, flatView = null, hidWas = 'free', liftWas = 0, seatWas = 0;

  // A cut: the game has moved the body (or the whole view) by itself. The picture goes black at once and comes up again.
  // Each separate fade omits just one hide transition. Other cuts,
  // including changes of height or seat, still have their full duration.
  let cutOther = 0;
  let cutWithoutSheets = 0;
  let cutWithoutGalleryExit = 0;
  const galleryExit = () => gb.state.phase === 'exiting' && gb.hides[gb.state.hidden]?.code === 'H19';
  const cutNow = () => { cut = 1; cutOther = 1; cutWithoutSheets = 1; cutWithoutGalleryExit = 1; n.cuts++; };
  const source = makeSource({
    input, body, hands, fix, way,
    // a night starts (or the headset came on in the middle of one): the head stands over the body, facing the way the body faces
    onStart() { const b = gb.state; body.place(b.x, b.z, b.yaw); cutNow(); n.titleSteps = 0; n.started++; },
    // the game's own switch, the row "Flashlight off once hidden" of the tuning panel (config/rules.json, stage.hide.lightOff; R86)
    lightOff: () => live.stage?.hide?.lightOff !== false,
  });

  // The headset's own drawing numbers: `xr` in the Play setting `quest` (config/showcase.json, tiers.quest.draw.xr), when the
  // Play settings builder has written it (R37): { foveation, framebufferScale, rate }. Until then nothing is set and
  // three.js's own hold (eye picture at the headset's own size, foveation 1, the headset's own picture rate).
  //   framebufferScale   the eye picture's size against the headset's own (1 is the headset's own)
  //   foveation          0 (the whole picture sharp) to 1 (the edges drawn as coarsely as the headset allows)
  //   rate               pictures a second asked of the headset, if it is written and the headset offers that rate
  const HX = SHOW.tiers?.quest?.draw?.xr ?? null;
  const headset = { from: HX ? 'config/showcase.json, tiers.quest.draw.xr' : 'three.js defaults (tiers.quest.draw.xr is not written)', asked: HX };
  // The headset taken off: the XR session says "hidden" (the page itself does not), and the night stops stepping because
  // no picture is asked for. The headset's own menu up: the session says "visible-blurred"; pictures are still asked for,
  // but the player's hands are the menu's and cannot act. In both the night holds (a player who cannot act is not to be
  // caught: decided by the lead, Dec 11) and the sound is told to rest, and to go on when the session is "visible" again (R33).
  const seen = { now: 'visible', resting: false, rests: 0, wakes: 0 };
  function visibility(s) {
    if (s !== session.session) return; // late event from a previous visit
    seen.now = G.screens.paused ? 'paused' : s?.visibilityState ?? 'visible';
    const rest = seen.now !== 'visible';
    if (rest) input.away(); // also cancel a partial resume tap under the system menu
    if (rest === seen.resting) return;
    o.resetFrameTime();
    seen.resting = rest; if (rest) seen.rests++; else seen.wakes++;
    window.__sound?.rest?.(rest);
  }

  let pauseLook = null;
  // The night lives in this tab. Do not give the keys the guard (or
  // request pointer lock) merely because the browser ended immersion.
  const resumeDesktop = () => {
    if (!G.screens.paused || session.session || button.disabled) return;
    if (G.screens.desktopPaused) {
      G.screens.closePause();
      G.keyboard.resume(gb.state);
      visibility(null);
      return;
    }
    G.screens.closePause();
    pauseLook = null;
    syncButton(G.phase);
    G.setSource(null); mine = false;
    visibility(null);
    setEntry('ready', readyHint);
  };
  function shiftInfo(inHeadset = false) {
    const view = G.screen();
    return pauseInfo(G.session, view, G.pauseWarning(view), mine ? source : null, inHeadset);
  }
  function pauseShift() {
    if (G.screens.paused) return;
    pauseLook = mine ? body.state.look : null;
    G.screens.pauseShift(shiftInfo(), mine ? button : null, resumeDesktop);
  }
  // A live headset needs its own board, not a browser dialog or a new
  // session. Refresh the text on a setting change, not the pose or clock.
  let guideBoard = null;
  function updateGuide() {
    G.screens.vrGuide(shiftInfo(true), XR.turn);
    const { night, room, cover, clock, fixed, total, objective, handAction, hint, turnHint, volumeHint, controls } = G.screens.guide;
    guideBoard = { key: 'pause', lines: [
      { role: 'name', text: 'Shift paused   ·   ' + clock },
      { role: 'goal', text: fixed + '/' + total + ' fixed' + (objective ? DISPATCH_BREAK + objective : '') },
      ...(handAction ? [{ role: 'action', text: handAction }] : []),
      { role: 'start', text: hint, state: 'ready' },
      { role: 'turn', text: turnHint },
      ...(volumeHint ? [{ role: 'volume', text: volumeHint }] : []),
      { role: 'control', text: 'Night ' + night + ': ' + room + (cover ? '   ·   Hidden in ' + cover : '') },
      ...controls.map(text => ({ role: 'control', text })),
    ] };
  }
  function toggleGuide() {
    if (guideBoard) {
      guideBoard = null; G.screens.vrGuide(null);
      words.hide(); // before the tablet renders its next security camera
      input.resume(gb.state);
    } else updateGuide();
    visibility(session.session);
  }
  function drawGuide() {
    // Hold the last museum pose and rig. Only the eye cameras and the
    // guide follow the live head. No AI, hand actions, feeds or sound ticks.
    const h = body.state.head, rig = session.rig;
    const head = _v.set(h.x, h.y, h.z).applyMatrix4(rig.matrixWorld).toArray();
    words.frame({ screen: guideBoard, head, yaw: rig.rotation.y + h.yaw, pitch: h.pitch,
      guideView: promptEyes(renderer.xr.getCamera().cameras) });
    veil.frame({ dark: Math.max(.5, cut, body.state.dark), moving: false, dt: 0 });
    for (const w of test.wants) { w.took = true; w.left = 0; }
    // The frozen camera controls can stick out below the pause board.
    // Hide them only for this draw; resume can precede the next body step.
    const tablet = G.tablet.group, wasVisible = tablet.visible;
    tablet.visible = false;
    try { return drawEyes(); }
    finally { tablet.visible = wasVisible; }
  }

  function pauseDesktop(reason) {
    if (G.phase !== 'night' || !G.keyboard || G.screens.paused || mine || session.session || button.disabled || probe.state.page) return;
    if (reason === 'mouse' && G.tuning?.rows().shown) return;
    G.keyboard.stop();
    pauseShift();
    visibility(null);
  }
  G.keyboard?.onInterrupt(pauseDesktop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseDesktop('hidden'); });
  addEventListener('keydown', e => {
    if (e.repeat || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    if (e.code !== 'KeyP' && e.code !== 'Escape') return;
    if (e.code === 'KeyP' && G.screens.desktopPaused) resumeDesktop();
    else pauseDesktop('key');
    // The opening Escape must not also dismiss the newly focused dialog.
    if (e.code === 'Escape' && G.screens.paused) e.preventDefault();
  });

  session.on('before', () => {
    tierBefore = o.tier();
    if (tierBefore !== 'quest') o.setTier('quest');        // straight to the headset, graded inside the materials
    if (Number.isFinite(HX?.framebufferScale)) renderer.xr.setFramebufferScaleFactor(HX.framebufferScale);
    if (Number.isFinite(HX?.foveation)) renderer.xr.setFoveation(HX.foveation);
  });
  session.on('enter', (s) => {
    const resuming = G.screens.paused, crouch = wish.crouch;
    setEntry('live', resuming ? 'Waiting for headset tracking…' : 'Follow the instructions in your headset.');
    n.titleSteps = 0;
    input.reset(); hands.reset(); source.reset(); placed = false; phaseWas = null; wish.flashlight = !!gb.state.torch;
    if (resuming) { wish.crouch = crouch; wish.tablet = !!gb.state.tablet; }
    settings.begin();                                      // what the browser has kept of the player's own settings: read now, and at no other time
    s.addEventListener('visibilitychange', () => visibility(s));
    visibility(s);
    if (Number.isFinite(HX?.rate) && s.updateTargetFrameRate && [...(s.supportedFrameRates ?? [])].includes(HX.rate)) s.updateTargetFrameRate(HX.rate).catch(() => {});
    pace.asked = null;
    if (probe.state.page) probe.start(s);
  });
  session.on('leave', () => {
    guideBoard = null; G.screens.vrGuide(null);
    fit.clear();
    lid(null);
    if (tierBefore && tierBefore !== 'quest') o.setTier(tierBefore);
    tierBefore = null;
    probe.stop();
    veil.hide(); hide.hide(); fix.hide(); way.hide(); words.hide(); tune.close(); settings.end(); hands.reset(); source.reset();
    body.seat(0); seatHead = null; seatWas = 0;
    session.rig.position.set(0, 0, 0); session.rig.rotation.set(0, 0, 0);
    if (mine && G.phase === 'night' && !probe.state.page) pauseShift();
    else if (mine) { G.setSource(null); mine = false; }
    visibility(null);
    setEntry('ready', readyHint);
  });

  // One button and one session, whether starting from the menu or moving
  // an existing night into the headset. The flat clock never starts here.
  const button = document.createElement('button');
  button.id = 'enter-vr';
  button.textContent = 'Enter VR';
  button.style.display = 'none';
  const readyHint = 'In VR, wait for the green prompt before pulling a trigger.';
  const { inMetaBrowser } = o;
  const preview = inMetaBrowser && window.self !== window.top && !probe.state.page && /^https?:$/.test(location.protocol);
  // A new tab starts from scratch, so offer it only before the first shift.
  // Keep the exact address (including any launch options) inside the browser.
  const offerTab = () => preview && G.phase === 'title' && !G.nights.length;
  function openGame() {
    const blocked = 'Tab blocked. Try the preview’s own open-in-new-tab option or allow pop-ups and try again.';
    let next;
    try {
      // A blocked pop-up can log its destination, so ask for a blank tab.
      // A sandboxed response can forbid reading that tab or writing its
      // opener. Navigate only: index.html suppresses the referrer and the
      // new tab disowns its opener before the game loads.
      next = window.open('', '_blank');
      if (!next) return blocked;
      next.location.replace(location.href);
      return 'Switch to the new tab and choose Enter VR.';
    } catch {
      next?.close();
      return blocked;
    }
  }
  const setEntry = (state, message) => {
    button.disabled = state === 'pending';
    button.textContent = state === 'live' ? 'Leave VR' : button.disabled ? 'Entering VR…' :
      G.screens.paused ? 'Resume VR' : 'Enter VR';
    const openTab = offerTab() && (state === 'tab' || state === 'failed') ? openGame : null;
    G.screens.vrStatus(state, message, { headset: inMetaBrowser ? wordsOf(source) : null, openTab });
  };
  button.addEventListener('click', async (e) => {
    e.stopPropagation();
    if (button.disabled || G.screens.desktopPaused) return;
    if (session.presenting) { await session.leave(); return; }
    if (o.note?.textContent?.startsWith('Could not enter VR.')) o.note.textContent = '';
    setEntry('pending', 'Allow VR in your browser to continue.');
    try {
      await session.enter();
    } catch {
      const message = 'Could not enter VR. ' + (offerTab() ? 'Try again here or open the game separately.' : 'Check headset permissions and try again.');
      setEntry('failed', message);
      if (!G.screens.paused && (G.phase !== 'title' || probe.state.page) && o.note) o.note.textContent = message;
      button.focus?.();
    }
  });
  if (probe.state.page) button.style.zIndex = '901';
  function syncButton(phase) {
    const parent = phase === 'title' && !probe.state.page ? G.screens.vrSlot : document.body;
    if (button.parentNode !== parent) parent.appendChild(button);
  }
  G.onScreen(syncButton);
  if (inMetaBrowser) setEntry('checking', 'Checking VR support…');
  session.supported().then((yes) => {
    if (yes) {
      button.style.display = '';
      setEntry('ready', readyHint);
      hands.load();
    } else if (offerTab()) {
      setEntry('tab', 'VR needs its own tab. Choose Enter VR there.');
    } else {
      setEntry('unsupported', inMetaBrowser ? 'VR unavailable. Check VR permissions in Quest Browser, then reload.' : 'For VR, open the game in your headset browser.');
    }
  });

  // What the page shows in words, read from the game's own screens (src/game/screens.js). No word here is VR's own.
  function pageWords(held) {
    const keys = G.phase === 'title' ? titleControls(wish, n.titleSteps, held, G.nights.length > 0) : null;
    if (keys) G.screens.vrTitle(keys);
    const t = G.screens.text();
    return { title: t.title ? t : null, keys,
      words: t.closing ? t.words : '', prompt: t.prompt, said: t.said, repair: t.repair, routeCue: t.routeCue, coverCue: t.coverCue,
      hunterCue: t.hunterCue, clockIn: t.clockIn, dawnCue: t.dawnCue, offPlate: t.offPlate, byDesk: t.byDesk, black: t.black, hidden: t.hidden, departure: t.departure };
  }
  function boards(w, raised, sill) {
    let screen = null, prompt = null;
    if (w.title) {
      const { name, last, start, help, tip, retry } = w.title;
      const [goal, ...controls] = help;
      const line = (role, text, state) => ({ role, text, state });
      screen = { key: 'title', lines: [
        line('name', name), line('report', last), line('tip', tip),
        line('retry', retry, w.keys?.retry), line('start', start, w.keys?.start),
        line(last ? 'settings' : 'goal', goal), ...controls.map(text => line('control', text)),
      ].filter(l => l.text) };
    } else if (w.words) screen = { key: 'words', lines: [{ text: w.words, size: 0.1 }] };
    const lines = [];
    if (w.said) {
      const [alarm, direction] = w.said.split(DISPATCH_BREAK);
      if (direction && w.hidden === 1) {
        // Keep the entire opening clear: put both details on the dark
        // strip with the grip instruction rather than across the view.
        lines.push({ text: alarm + ' · ' + direction, size: 0.23, bold: true, ink: '#ffce80', gap: 0.22, balance: true });
      } else if (direction) {
        lines.push({ text: alarm, size: 0.23, balance: true, oneRow: w.clockIn, gap: 0.28 });
        lines.push({ text: direction, size: 0.24, bold: true, ink: w.coverCue ? '#a3e5c5' : '#ffce80', balance: true });
      } else if (w.routeCue) lines.push({ text: alarm, size: 0.24, bold: true, ink: '#ffce80', balance: true, oneRow: w.offPlate != null });
      else if (w.dawnCue) lines.push({ text: w.said, size: 0.215, bold: true, oneRow: true });
      else lines.push({ text: w.said, size: 0.24, dim: true, gap: 0.3 });
    }
    if (w.prompt) {
      const status = w.hidden === 1 && (w.departure ?? coverStatus(w.prompt));
      const ink = status?.danger ? '#ffce80' : undefined;
      // Narrow sills have room for one line only. Don't grow the board
      // into the opening or raise a second warning in front of a hunter.
      if (status && !status.exit) lines.push({ text: status.heading, size: 0.24, bold: true, ink });
      else if (status && sill && !sill.shape.twoRows) lines.push({ text: status.compact + ' · ' + status.exit, size: 0.24, ink });
      else if (status?.turn && sill) {
        lines.push({ text: status.heading + ' · ' + status.turn, size: 0.215, bold: true, ink: '#ffce80', gap: 0.32 });
        lines.push({ text: status.exit, size: 0.215 });
      } else if (status?.turn) {
        lines.push({ text: status.heading, size: 0.205, balance: true, gap: 0.16 });
        lines.push({ text: status.turn, size: 0.215, bold: true, ink: '#ffce80', balance: true, gap: 0.24 });
        lines.push({ text: status.exit, size: 0.215 });
      } else if (status) {
        lines.push({ text: status.heading, size: 0.215, bold: true, ink, gap: 0.32 });
        lines.push({ text: status.exit, size: 0.215 });
      } else if (w.prompt.endsWith(LOUD_ENTRY)) {
        lines.push({ text: w.prompt, size: 0.24, balance: true, ink: '#ffce80' });
      } else lines.push({ text: w.prompt, size: 0.28, balance: w.hidden === 1, oneRow: w.switchControl || w.bellControl });
    }
    if (lines.length) prompt = { lines, raised, route: w.routeCue, cover: w.coverCue };
    return { screen, prompt };
  }

  // The catch. The flat game turns the view to the creature; in a headset the view is the head's alone, so the creature
  // is brought to the head instead: it starts where the game has it and ends in front of the eyes wherever they look.
  const _m = new THREE.Matrix4(), _f0 = new THREE.Matrix4(), _f1 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _p = new THREE.Vector3(), _s = new THREE.Vector3();
  let catchAim = null;
  const _ch = new THREE.Vector3();
  function catchOnHead(v, alpha, recess) {
    catchAim = null;
    // who caught, and where it stood when it did: the game's own word (game.caught(), R25)
    const c = live.stage.catch, t = (n.caughtSteps + alpha) * BODY_DT, k = G.caught();
    const who = ['statue', 'lamp', 'listener'].indexOf(k?.who);
    if (who < 0 || t > c.turn + c.face) return;
    if (!caughtFrom) caughtFrom = k.from;
    const root = G.creatures.rigs[who].root, b = body.state, w = Math.min(1, t / c.turn);
    const face = Math.atan2(-(caughtFrom[0] - v.pos[0]), -(caughtFrom[1] - v.pos[2]));       // the way the flat view turns to
    // (R585) the Statue, to a head that looks up: its head is high above the eyes when it catches, and the turn's share of the head's pitch lifted it higher still, out of
    // the view, in the light. So that pitch comes in with its own lunge instead (the game's word, caught().k: 0 to 1, and it moves only in the dark), all of it at the end
    const yaw = turnTo(face, b.look, w), pitch = b.head.pitch * (who === 0 && b.head.pitch > 0 ? k.k * k.k : w);
    root.updateMatrix();
    _f0.makeRotationY(face).setPosition(v.pos[0], v.pos[1], v.pos[2]);
    _f1.makeRotationFromEuler(_e.set(pitch, yaw, 0)).setPosition(b.hx, b.eye, b.hz);
    _m.copy(_f0).invert().multiply(root.matrix).premultiply(_f1).decompose(root.position, root.quaternion, _s);
    if (recess) fit.apply(G.creatures.rigs[who], recess, _f1, t, c, v.yaw, face);
    // where its head is now, for the light (flashlight below)
    catchAim = { yaw, pitch, head: G.creatures.rigs[who].head.getWorldPosition(_ch).toArray() };
  }

  // Holding the pace (R61, src/core/pace.js). In a headset the page's own picture times stop, so the pace is told of each
  // headset frame here, and each eye is asked to be drawn at the share it answers: one view.requestViewportScale(share())
  // for each eye, each frame. The headset takes it up at the next frame (STATED, the WebXR rules). Whether Meta's browser
  // does through three.js is UNKNOWN; the emulator takes the number and draws the eye at the same size (MEASURED, xrtest).
  // The time: main.js hands frame() the seconds between two frames; summed they are the times the headset gave, less
  // where the sum began, and the pace only ever looks at the time between two. Not told while the night holds (the
  // headset off, its menu up): those are not pictures of play, and the gap is passed over as a pause.
  const pace = { ms: 0, ticks: 0, asked: null, asks: 0, can: null };
  function paceFrame(pose, dt) {
    pace.ms += dt * 1000;
    if (seen.now !== 'visible') return;
    tick(pace.ms); pace.ticks++;
    const k = share();
    for (const view of pose.views) { pace.can = typeof view.requestViewportScale === 'function'; if (pace.can) view.requestViewportScale(k); }
    if (k !== pace.asked) { pace.asked = k; pace.asks++; }
  }

  // one frame in the headset
  const _hq = new THREE.Quaternion(), _he = new THREE.Euler(0, 0, 0, 'YXZ'), _v = new THREE.Vector3(), _w = new THREE.Vector3();
  // (The lead's ruling of Dec 13, 2:37 PM MT) While a hiding spot has lowered the rig, the hands rest on the game's floor: the lowest
  // height a hand is drawn at, in the headset's floor space (hands.js `rest`); null where nothing is held
  const handFloor = () => { const b = body.state; return Number.isFinite(XR.hide.handFloor) && b.hideEye !== null && b.lift < 0 ? XR.hide.handFloor - b.ry : null; };
  // (R250) the hiding spot the body is getting into, is in or is getting out of, and how high its eye is: what the game's own hide
  // carries (`eye` at `gb.hides[i]`, metres over the floor: R251, night-23). The map's word for the posture is not asked (R256): the
  // height says it. A game whose hides carry no height (before night-23) gets the rules' standing eye in every spot. Held through
  // a catch (a player caught in a spot is caught at the spot's height); given back at the title and at dawn.
  // (`test.eyes`, `test.roofs`: the check's own trial heights for this page, by the door `hideEye`; none in a player's game)
  const eyeOf = (i) => { const h = gb.hides[i]; return Number.isFinite(test.eyes[i]) ? test.eyes[i] : Number.isFinite(h?.eye) ? h.eye : live.hand.eye; };
  const roofOf = (i) => { const h = gb.hides[i]; return Number.isFinite(test.roofs[i]) ? test.roofs[i] : Number.isFinite(h?.roof) ? h.roof : undefined; };
  const spotNow = () => {
    if (gb.state.phase === 'free' || (G.phase !== 'night' && G.phase !== 'caught')) return null;
    const i = gb.state.hidden, h = gb.hides[i]; if (!h) return null;
    // At the standing curtain, wait until safely inside to set the viewing
    // height under black. Otherwise each change in tracked height refreshes
    // the lift fade and hides a catch that interrupts the slide. Also keep
    // the shrine's first-step catch at the player's height. Never drop an
    // existing lift or a roof guard.
    if (gb.state.phase === 'entering' && body.state.hideEye === null && !Number.isFinite(roofOf(i)) &&
        ((h.cover === 'curtain' && h.posture === 'stand') || (G.phase === 'caught' && h.code === 'H18'))) return null;
    // (in a catch the game's body is not stepped, and the rig is left as the catch found it: nothing is taken anew)
    return { phase: G.phase === 'night' || gb.state.phase === 'exiting' ? gb.state.phase : 'hidden', eye: eyeOf(i), roof: roofOf(i) };
  };
  // with `hide.eye` off a low hiding spot (its eye at the rules' crouching eye or under it) lowers the rig as a stick crouch does (as
  // before xr-28); with it on the spot's own height does it
  const lowered = () => wish.crouch || (XR.hide.eye === false && gb.state.phase !== 'free' && G.phase === 'night' && !!gb.hides[gb.state.hidden] && eyeOf(gb.state.hidden) <= live.hand.crouch + 1e-9);
  function frame(dt) {
    fit.clear();
    if (!session.presenting) return G.screens.paused;
    const f = renderer.xr.getFrame(), space = renderer.xr.getReferenceSpace();
    const pose = f && space ? f.getViewerPose(space) : null;
    if (G.screens.paused && !guideBoard) {
      if (!pose || session.session.visibilityState !== 'visible') return true;
      dt = 0; // neither the permission sheet nor tracking time belongs to the night
    }
    n.pictures++;
    if (pose) {
      paceFrame(pose, dt);
      const t = pose.transform;
      _he.setFromQuaternion(_hq.set(t.orientation.x, t.orientation.y, t.orientation.z, t.orientation.w));
      body.setHead(t.position.x, t.position.y, t.position.z, _he.y, _he.x);
      if (!placed) {
        placed = true; body.state.standing = Math.max(t.position.y, 0);
        takeSeat();                                          // a visit that starts seated: the rise is taken at this first picture, under the cut of the start
        // the sticks take over from the keys; in the middle of a night the game starts the new source, which stands the head over the body
        mine = G.setSource(source);
        if (G.screens.paused) {
          // Same source and same night: no start, no replayed button edges.
          // The replacement headset can have a completely new floor origin.
          body.resume(gb.state, pauseLook, lowered(), spotNow());
          // An existing transition keeps its fade. Do not start a new
          // blackout and run the hunters while the player cannot see.
          liftWas = body.state.lift; seatWas = body.state.seat;
          pauseLook = null;
          G.screens.closePause();
          syncButton(G.phase);
          visibility(session.session);
        } else if (G.phase !== 'night') { const b = gb.state; body.place(b.x, b.z, b.yaw); }
      }
    }
    if (placed) {
      const allowed = pose && mine && G.phase === 'night' && !probe.state.page && session.session.visibilityState === 'visible';
      const action = input.guideAction(allowed ? session.session : null, !!guideBoard);
      if (action === 'pause') {
        toggleGuide();
        dt = 0;
      } else if (action === 'turn' && guideBoard) {
        settings.toggleTurn();
        updateGuide();
      } else if (guideBoard && G.settings && (action === 'quieter' || action === 'louder')) {
        G.settings.step('loud', action === 'louder' ? 1 : -1);
        updateGuide();
      }
      if (guideBoard) return drawGuide();
      const held = seen.now !== 'visible';                 // the headset is off or its own menu is up: the night holds
      // For the check only (the door `hold`): the check holds the night and gives it out a picture at a time, `test.per` steps
      // with each picture it asks for and none with any other. `fed` is what this picture gets; -1: no hold, the clock feeds.
      let fed = -1;
      if (test.hold) {
        fed = 0;
        for (const w of test.wants) { w.took = true; if (!held && !fed && w.left > 0) fed = test.per; }
        if (fed) for (const w of test.wants) w.left = Math.max(0, w.left - 1);
      }
      if (fed >= 0) dt = fed * BODY_DT;                    // held, a picture is as long as the steps it was given
      if (!held) input.read(session.session, f, space, dt); else input.away();   // (the hands are the menu's then: no button is read, the hands stay where they were, and no swing is read across it)
      hands.rest(wish, handFloor());                           // (ruling of Dec 13, 2:37 PM MT) in a spot that lowered the rig the hands rest on the floor
      // A report has two ways out. Read a fresh press, not the tablet's
      // position: it may already have been up when the guard was caught.
      if (G.phase === 'title') {
        const { command } = titleControls(wish, n.titleSteps, held, G.nights.length > 0);
        if (command === 'retry') G.retry();
        else if (command === 'start') G.start();
      }
      if (G.phase === 'night' && body.carry(gb.state) > 0.5) cutNow();       // a test stood the body somewhere
      // not while it holds. (With the headset off a real one asks for no picture, so this is never reached; the emulated one goes on asking)
      // R701: the body clears its hide on the first free step. Match the
      // catch to that exact step, even if this picture takes several steps.
      let galleryContact = false;
      const step1 = () => {
        const was = G.phase, hid = body.state.hideEye !== null;
        hands.rest(wish, handFloor());                       // the hands as the rig stands at this step
        const leavingGallery = was === 'night' && galleryExit();
        G.step(); n.steps++;
        if (leavingGallery && G.phase === 'caught' && gb.state.phase === 'free' && G.caught()?.who === 'statue') galleryContact = true;
        if (was === 'night' && hid && source.last?.beam?.from[1] < 0) n.beamUnder++;
        if (was === 'night') { body.after(gb.state, lowered(), spotNow()); n.nightSteps++; } else body.idle(wish, lowered(), spotNow());
        const now = G.phase;
        n.titleSteps = now === 'title' ? n.titleSteps + 1 : 0;
        n.caughtSteps = now === 'caught' ? (was === 'caught' ? n.caughtSteps + 1 : 0) : 0;
        if (now !== 'caught') caughtFrom = null;
      };
      if (fed >= 0) { for (let i = 0; i < fed; i++) clock.advance(step1); clock.alpha = 0; clock.carry = 0; }
      else if (!held) clock.feed(dt, step1);
      // the game's own picture of this instant: the creatures, the things, the tablet's camera picture, the page's words.
      // (The tablet draws a camera's picture in there: the game itself keeps the headset's eyes out of that one drawing, R29.)
      // (R507: nor the headset's prompt of the picture before: words.js leaves its board out of that drawing and puts it back at once)
      const repair = hands.repairGrip(wish, true);
      const v = words.offCamera(() => G.frame(clock.alpha, body.state.look, repair));
      flatView = v;
      if (stoodAt) { const c = G.creatures.rigs[stoodAt.who].root; c.position.x = stoodAt.x; c.position.z = stoodAt.z; c.rotation.y = stoodAt.yaw; c.visible = true; }   // the check's door `stand`
      const ph = G.phase;
      if (ph !== phaseWas) {
        // the title and dawn are views of the game's own choosing: the head is stood there, facing the way the game looks
        if (ph === 'title') { body.place(v.pos[0], v.pos[2], Math.PI); cutNow(); }       // the page's title view sways; a headset's does not
        if (ph === 'dawn') { body.place(v.pos[0], v.pos[2], v.yaw); cutNow(); }
        phaseWas = ph;
      }
      const hiding = ph === 'night' && (gb.state.phase === 'entering' || gb.state.phase === 'exiting');
      // (R250) the rig's height for a hiding spot changes under black only: a picture in which it changed is black, whatever else
      const lifted = body.state.lift !== liftWas; liftWas = body.state.lift;
      // the same for the rise of a seated player: the board sets it late in a picture (below), when the rig of that picture is
      // already placed, so the rig takes it in the picture after. That picture is black too, and not a step lighter.
      const sat = body.state.seat !== seatWas; seatWas = body.state.seat;
      // (R592) getting into a spot in the ordinary way: the rig keeps the player's own turn all through the body's `entering`, and is turned to look out (as told below, by the same
      // switches) in the first picture that finds the body `hidden`, here, before the cut of getting in is let down from 1: the picture before was black, and body.face blends nothing
      if (ph === 'night' && gb.state.phase === 'hidden' && hidWas === 'entering' && gb.hides[gb.state.hidden] && XR.hide.turn && live.stage?.hide?.turn !== false) body.face(hide.lookOut(gb.hides[gb.state.hidden]));
      if (hiding || lifted || sat) cut = 1; else cut = Math.max(0, cut - dt / XR.dark.cut);
      // R653: an interrupted cloakroom slide no longer needs to mask the turn.
      const entering = gb.state.phase === 'entering' ? gb.hides[gb.state.hidden]?.code : null;
      const railIn = entering === 'H21';
      if ((hiding && !railIn) || lifted || sat) cutOther = 1; else cutOther = Math.max(0, cutOther - dt / XR.dark.cut);
      if (ph === 'caught' && railIn) cut = Math.min(cut, cutOther);
      // The Listener can stop the guard halfway through the Storage sheets,
      // tent, scaffold or gallery velvet. There's no turn to mask after contact. Keep
      // the entry itself black, as well as any unrelated height or seat cut.
      const sheetsIn = entering === 'H4' || entering === 'H12' || entering === 'H13' || entering === 'H19';
      if ((hiding && !sheetsIn) || lifted || sat) cutWithoutSheets = 1;
      else cutWithoutSheets = Math.max(0, cutWithoutSheets - dt / XR.dark.cut);
      if (ph === 'caught' && sheetsIn && G.caught()?.who === 'listener') cut = Math.min(cut, cutWithoutSheets);
      // Keep the move itself black. Once outside, release only the curtain's
      // remaining fade for this contact, not for a later catch or a normal exit.
      if ((hiding && !galleryExit()) || lifted || sat) cutWithoutGalleryExit = 1;
      else cutWithoutGalleryExit = Math.max(0, cutWithoutGalleryExit - dt / XR.dark.cut);
      if (ph === 'caught' && galleryContact) cut = Math.min(cut, cutWithoutGalleryExit);
      // Getting into a hiding spot: under the black of that cut the head is turned to where the eye looks from inside (the
      // spot's look point where the map gives one, R141; else the way out), as a person turns round getting into a cupboard.
      // The player used the spot facing it, and would else stand in there looking at its back.
      const spot = ph === 'night' && gb.state.phase !== 'free' ? gb.hides[gb.state.hidden] : null;
      // The switch is the game's own field `stage.hide.turn` (config/rules.json; the row "Turn to the way out on hiding" of the tuning
      // panel; R66, R73), which the page reads too; ?xrhideturn=0 (XR.hide.turn) turns it off for a visit. Getting out turns nothing back.
      // (R592) here only a body found inside at once; getting in that ends outside again, in a catch or at dawn turns nothing
      if (spot && hidWas === 'free' && gb.state.phase === 'hidden') { if (XR.hide.turn && live.stage?.hide?.turn !== false) body.face(hide.lookOut(spot)); if (!hiding) cutNow(); }
      hidWas = spot ? gb.state.phase : 'free';
      const r = body.rig(clock.alpha);
      session.rig.position.set(r.x, r.y, r.z);
      session.rig.rotation.set(0, r.yaw, 0);
      session.rig.updateMatrixWorld(true);
      const recess = ph === 'caught' ? interrupted(ph, gb.state, gb.hides[gb.state.hidden], G.caught()) : null;
      // The physical lid already clears the lunge. Keep the same catch
      // framing, without swinging a second copy of the baked front.
      const physicalLid = recess && G.things.physicalCover(gb.state.hidden);
      const openLid = lid(physicalLid ? null : recess, XR.hands.light === 'right' ? 'left' : 'right') || physicalLid;
      if (ph === 'caught') catchOnHead(v, clock.alpha, openLid ? recess : null); else catchAim = null;
      hands.rest(wish, handFloor());                         // (a step of this picture may have moved the rig)
      // Pose the push bar and moving PA plug before fitting the glove.
      way.frame({ presenting: ph === 'night', dt, head: [body.state.hx, body.state.hz], b: gb.state });
      fix.frame({ presenting: true, dt, at: [body.state.hx, body.state.hz] });                   // the piece a hand moves, as far as the game has counted
      hands.frame(wish, true, { x: body.state.head.x, y: body.state.head.y, z: body.state.head.z, q: _hq }, repair);
      flashlight(v);
      const b = body.state;
      // the tuning panel: while it is up it has the left hand (input.js), and the other boards make way for it
      const tuneOn = tune.frame({ wish, dt, head: [b.hx, b.eye, b.hz], yaw: b.look });
      // the settings board: at the title only, and not while the tuning board is up
      wish.panel.on = settings.frame({ wish, dt, head: [b.hx, b.eye, b.hz], yaw: b.look, title: ph === 'title' && !tuneOn && !held }) || tuneOn;
      const w = pageWords(held);
      // the dark shell of a hiding spot first: inside one the prompt lies on the shell, outside its opening (words.js)
      hide.frame({ spot: spot && gb.state.phase === 'hidden' ? spot : null, eye: b.hideEye ?? b.eye,
        physical: !!spot && G.things.physicalCover(spot.i) });
      // A fresh alarm replaces the heading, not the grip instruction.
      // game.js then sends only the exit part of the body's prompt.
      const exitLine = hide.state.on && !!w.prompt && (!!w.departure || w.prompt === gb.state.prompt ||
        (!!w.said && w.prompt === coverStatus(gb.state.prompt)?.exit));
      // Mirror the exit line with the working hand. A slide needs room
      // through a wider turn than the sentry box's straight push.
      const clear = spot && XR.words.inSpot.clear[spot.code];
      if (clear && exitLine && !gb.state.tablet && way.atEdge(spot.code)) {
        const [lx, lz] = way.edgeOf(spot, 'out').left2, angle = hide.state.look;
        const slope = !G.tablet.group.visible && G.things.physicalCover(spot.i) ? clear.peekSlope : 0;
        words.aside(-Math.sign(lx * Math.cos(angle) - lz * Math.sin(angle)) * clear.offset, clear.turn, slope);
      } else words.aside(0);
      // (R583) what the prompt is about, for words.sooner: a fault (R566), or the way into an open hiding spot, only from outside, the hand empty, no timed line, and while the line shown is the body's own
      // (R614) or one light switch, named in words.sooner by its room and its place in the map's list of switches (corridor#6): on the same terms as the open hiding spot
      // (R648) or one hiding spot while it is shut, named in words.sooner by its code and the word shut (H21 shut): on the same terms as the open hiding spot
      const fNow = gb.state.focus, ownLine = gb.state.phase === 'free' && gb.state.holding < 0 && !wish.panel.on && !w.said && !!w.prompt && w.prompt === gb.state.prompt;
      const fixed = w.repair && XR.words.over?.[w.repair] != null ? gb.jobs.find(j => j.code === w.repair) : null;
      const atRepair = fixed && Math.hypot(gb.state.x - fixed.wx, gb.state.z - fixed.wz) <= live.hand.use;
      const routePanel = ph === 'night' && w.routeCue && !w.prompt && !fNow
        ? facingFixedPanel(b, gb.jobs, G.session.night.jobs, live.hand.use) : null;
      const aboutNow = atRepair ? fixed.code
        : fNow?.kind === 'job' ? fNow.o?.code ?? null
        : fNow?.kind === 'hide' && fNow.open && ownLine ? fNow.o?.code ?? null
        : fNow?.kind === 'hide' && !fNow.open && ownLine && fNow.o?.code ? fNow.o.code + ' shut'
        : fNow?.kind === 'switch' && ownLine ? fNow.o.room + '#' + fNow.o.i
        : routePanel;
      // (R627) the open hiding spot the body stands free at (the game's own focus), for words.level: whatever the hand holds and whatever line is up
      const atNow = gb.state.phase === 'free' && fNow?.kind === 'hide' && fNow.open ? fNow.o?.code ?? null : null;
      const cameras = renderer.xr.getCamera().cameras;
      // Dock the open fault's own line (R639). The upright sarcophagus also
      // needs this clearance on the approach (R676), only for its own entry
      // instruction. The last moving tablet still counts after a release.
      const faultLine = fNow?.kind === 'job' && fNow.left > 0 && !!w.prompt && w.prompt === gb.state.prompt;
      // A switch alongside a marked door can come into reach while the
      // guard reads the next turn. Keep its hint off the camera and route.
      const switchLine = ownLine && fNow?.kind === 'switch';
      // The body can face the plate before the working glove can use it.
      // Keep the plate's anchor and any outage or cooldown message intact.
      w.switchControl = fNow?.kind === 'switch' && (fNow.canLight || fNow.canDarken) &&
        !!w.prompt && w.prompt === gb.state.prompt;
      if (w.switchControl && !hands.state.near) {
        // Use this picture's glove pose, not the previous simulation step.
        // After the beam is off, leave the exit turn alone on the board.
        if (w.offPlate != null) w.prompt = w.offPlate;
        else if (switchLine) w.prompt = wordsOf(source).reachSwitch;
      }
      // The desk comes into focus a step before the glove can ring the
      // bell. Change only the offered action, never the adjoining turn
      // or a warning that has already cleared the action altogether.
      w.bellControl = atTicketBell(gb.state) && !!w.prompt && w.prompt === gb.state.prompt;
      if (w.bellControl && !hands.state.near) w.prompt = wordsOf(source).reachBell;
      // A turn can be on screen before the hand is in reach. Use the same
      // high position as the grip instruction, but only for the actual cue:
      // a repair count or hunter warning can be showing on the same route.
      // A squeeze at the open trolley shares the board with a passing
      // turn. Both lines must clear the HIDE plate above its low bar.
      const entryLine = gb.state.phase === 'free' && fNow?.kind === 'hide' &&
        !!w.prompt && w.prompt === gb.state.prompt && way.atEdge(fNow.o.code);
      const coverLine = !!w.coverCue || entryLine && (atNow === 'H9'
        ? !w.said || !!w.routeCue
        : !w.said && way.kindOf(fNow.o) !== 'take' && aboutNow !== 'H17' && !way.absent(fNow.o, !!fNow.open));
      // The grip offer changes to a throw instruction at the very same
      // handle. Keep them together above the load, including on a drop
      // and re-grip. A switch, repair or hide still gets its own layout.
      const loadLine = gb.state.phase === 'free' && !fNow && !!w.prompt && w.prompt === gb.state.prompt &&
        (gb.state.offer >= 0 || gb.state.holding >= 0);
      const raised = w.bellControl || raisedPrompt(w, loadLine, gb.state.holding, b.head.pitch);
      const lens = promptLens(cameras, b.head.pitch, raised, coverLine);
      // Looking sideways in cover can put the exit line on the camera
      // display. Use the actual slab even during the last part of a lift.
      // Once dismissed at the case, the screen drops to the hip. Keep
      // the repair line above the lock instead of following it down.
      const stowingCase = aboutNow === 'J7' && !gb.state.tablet;
      const dock = XR.words.dock && !stowingCase && (faultLine || aboutNow === 'H17' || switchLine || w.bellControl || coverLine || loadLine || exitLine) ? tabletDock() : null;
      words.dockAt(dock);
      // (R647) for words.lifted: the body's timed line for a shut hiding spot while it is the only line shown (no prompt, no panel), by its own end (saidUntil), and whether the game's tablet is drawn in this picture; else none. Not by the focus: the head may have turned away
      words.liftAt(XR.words.lifted != null && !wish.panel.on && !!w.said && !w.prompt && w.said === gb.state.said && gb.state.saidAbout === 'shut spot' ? gb.state.saidUntil : null, G.tablet.group.visible);
      // The case and wall panels have two places for text: approaching
      // and looking down to work. The green confirmation stays in place.
      const atPanel = (faultLine || atRepair || routePanel) && XR.words.panelLine.jobs.includes(aboutNow);
      const repairView = ((ownLine && faultLine || atRepair) && aboutNow === 'J7') || atPanel
        ? G.tablet.group.visible && !stowingCase ? dock : promptEyes(cameras) : null;
      // A fresh alert needs space for a second row. Wait until the
      // tablet finishes moving before drawing either row on the sill.
      const shape = spot && XR.words.sill?.[spot.code];
      const sill = shape && exitLine && gb.state.phase === 'hidden' && way.atEdge(spot.code) &&
        !wish.panel.on && !gb.state.tablet && !G.tablet.group.visible && (!w.said || shape.rail?.slide || shape.twoRows)
        ? { shape, eyes: promptEyes(cameras) } : null;
      // R726: the free, open H17 instruction only. The moving tablet
      // keeps its own clearance even after the button has been released.
      const aisleView = aboutNow === 'H17' && !gb.state.tablet && !G.tablet.group.visible
        ? promptEyes(cameras) : null;
      const vanView = (aboutNow === 'H2' || aboutNow === 'H2 shut') && !gb.state.tablet && !G.tablet.group.visible
        ? promptEyes(cameras) : null;
      const deskView = w.byDesk ? promptEyes(cameras) : null;
      const dawnView = w.dawnCue ? promptEyes(cameras) : null;
      words.frame({ coverLine, switchLine, deskView, dawnView, vanView, aisle: aisleView ? { view: aisleView, spot: fNow.o } : null, sill, repairView, pitch: b.head.pitch, ...(wish.panel.on ? { screen: null, prompt: null } : boards(w, raised, sill)), head: [b.hx, b.eye, b.hz], yaw: b.look, shell: hide.state.on ? hide.state : null, about: aboutNow, at: atNow, lens });
      const eye = cameras[0];
      const black = Math.max(b.dark, cut, w.black);
      if (lifted) { n.lifts++; if (black < 1) n.liftsSeen++; }
      if (sat) { n.seats++; if (black < 1) n.seatsSeen++; }
      veil.frame({ dark: black, moving: wish.pace !== 'still' || wish.turn !== 0, tanHalf: eye ? 1 / eye.projectionMatrix.elements[5] : 1, dt });
    }
    return drawEyes();
  }
  function drawEyes() {
    renderer.info.reset();
    renderer.clear();
    renderer.render(scene, camera);
    drawn.calls = renderer.info.render.calls; drawn.triangles = renderer.info.render.triangles;      // of this picture, both eyes (read by the check only)
    doors();
    return true;
  }
  // the check's doors, asked after a picture is drawn: the eyes' numbers or the picture itself, with the state of the frame that was read
  function doors() {
    if (probeWanted) { const done = probeWanted; probeWanted = null; done({ ...readEyes(), state: state() }); }
    if (test.wants.length) { const done = test.wants.filter((w) => w.took && w.left === 0); if (done.length) { test.wants = test.wants.filter((w) => !done.includes(w)); const st = state(); for (const w of done) w.res(st); } }
    if (pictureWanted) { const p = pictureWanted; pictureWanted = null; p.done({ url: renderer.domElement.toDataURL(p.type, p.quality), state: state() }); }
  }

  // The game's own flashlight, held where the right hand is and pointed where it points.
  // With no right controller it sits beside the head as in the flat game.
  // In a catch the light is turned onto the creature (the lead's decision, Dec 12, 2:25 AM MT; kit/02-SUBJECT.md: "it lunges to
  // your head, the light catches it"): for the length of the lunge it shines from the head (catch.light in numbers.js) at the creature's head,
  // whatever the right hand does. The hand and the flashlight drawn in it stay in the hand. Whether the light is on is the
  // game's own word (the Statue's gutters); the rules are told nothing of this: the night is over when a catch begins.
  const BESIDE = [0.22, -0.2, -0.1];           // m: beside the head, as the flat game carries it (applyView in src/main.js)
  function flashlight(v) {
    const h = wish.hands.right, b = body.state;
    let pos, aim;
    if (h && !catchAim) {
      pos = _v.set(h.pos[0], h.pos[1], h.pos[2]).applyMatrix4(session.rig.matrixWorld).toArray();
      aim = _w.set(h.pos[0] + h.aim[0] * 10, h.pos[1] + h.aim[1] * 10, h.pos[2] + h.aim[2] * 10).applyMatrix4(session.rig.matrixWorld).toArray();
      if (b.hideEye !== null && pos[1] < 0) n.lightUnder++;
    } else {
      const e = catchAim ? _he.set(catchAim.pitch, catchAim.yaw, 0) : _he.set(b.head.pitch, b.look, 0);
      const at = catchAim ? XR.catch.light : BESIDE;
      pos = _v.set(at[0], at[1], at[2]).applyEuler(e).add(_w.set(b.hx, b.eye, b.hz)).toArray();
      aim = catchAim?.head ?? _w.set(0, 0, -10).applyEuler(e).add(_v).toArray();
    }
    // applyView also writes the camera; three.js puts the camera back on the head when it draws, so the camera is handed its own numbers
    o.applyView({ t: v.t, pos: camera.position.toArray(), pitch: camera.rotation.x, yaw: camera.rotation.y, fov: camera.fov, torch: { on: v.torch.on && !test.noLight, pos, aim } });
  }

  // ---- for the check `npm run xrtest`: what the headset was given, in numbers ----
  let probeWanted = null, pictureWanted = null, stoodAt = null;
  const drawn = { calls: 0, triangles: 0 };                 // what three.js counted for the last picture in the headset
  const test = { hold: false, per: 10, wants: [], noLight: false, eyes: {}, roofs: {} };          // the check's hold on the night (the door `hold`)
  const _pp = new THREE.Vector3(), _pq = new THREE.Quaternion(), _pe = new THREE.Euler(0, 0, 0, 'YXZ');
  function readEyes() {
    const gl = renderer.getContext(), s = session.session;
    const layer = s.renderState.baseLayer, pose = renderer.xr.getFrame().getViewerPose(renderer.xr.getReferenceSpace());
    renderer.state.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
    const eyes = pose.views.map((view) => {
      const vp = layer.getViewport(view);
      const px = new Uint8Array(vp.width * vp.height * 4);
      gl.readPixels(vp.x, vp.y, vp.width, vp.height, gl.RGBA, gl.UNSIGNED_BYTE, px);
      let sum = 0, lit = 0, h = 2166136261 >>> 0;
      for (let i = 0; i < px.length; i += 4) {
        const val = px[i] + px[i + 1] + px[i + 2];
        sum += val; if (val > 24) lit++;
        h ^= val; h = Math.imul(h, 16777619);
      }
      return { eye: view.eye, x: vp.x, y: vp.y, width: vp.width, height: vp.height, mean: sum / (px.length / 4) / 3, lit: lit / (px.length / 4), hash: (h >>> 0).toString(16), px };
    });
    // how unlike the two pictures are: the mean difference of the same pixel in each eye, 0..255
    let unlike = null;
    if (eyes.length === 2 && eyes[0].px.length === eyes[1].px.length) {
      let d = 0; const a = eyes[0].px, b = eyes[1].px;
      for (let i = 0; i < a.length; i += 4) d += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
      unlike = d / (a.length / 4) / 3;
    }
    for (const e of eyes) delete e.px;
    return { eyes, unlike };
  }
  // The head is read from the two eye cameras the pictures are drawn from: half way between them.
  // three.js keeps the game's one camera a little behind the head in VR (so that its view holds both eyes' views,
  // for culling); `behind` is that distance. Anything that needs the head's place must not read camera.position.
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
  function head() {
    const cams = session.presenting ? renderer.xr.getCamera().cameras : [];
    if (cams.length === 2) {
      _a.setFromMatrixPosition(cams[0].matrixWorld); _b.setFromMatrixPosition(cams[1].matrixWorld);
      cams[0].matrixWorld.decompose(_pp, _pq, _c);
      _pp.addVectors(_a, _b).multiplyScalar(0.5);
    } else { camera.getWorldPosition(_pp); camera.getWorldQuaternion(_pq); _a.copy(_pp); _b.copy(_pp); }
    _pe.setFromQuaternion(_pq);
    return { x: _pp.x, y: _pp.y, z: _pp.z, yaw: THREE.MathUtils.radToDeg(_pe.y), pitch: THREE.MathUtils.radToDeg(_pe.x), roll: THREE.MathUtils.radToDeg(_pe.z), eyesApart: _a.distanceTo(_b), behind: camera.getWorldPosition(_c).distanceTo(_pp) };
  }
  const deg = THREE.MathUtils.radToDeg;
  // (R639) The game's tablet for the prompt's dock (words.js), or null where it is not drawn or there are not two eyes. slab: the eight corners of its slab in the world, WHERE IT IS WHEN WHOLLY RAISED in what holds it now (words.dock.raised), so that the lowering carries no words down over a hand or a lever;
  // moving: the same eight as this picture draws them; head: the middle of the two eyes; see: for each eye, m: the world to its picture (-1 to 1 each way), x and y: the picture's half width and height as tans (R640, for lengths in a picture); whole(points, lim): is each of these points of the world in front of both eyes and within `lim` of the middle of each one's picture (1 is the picture's edge)?
  // The eyes are this picture's own: the session's views (three.js has their place in the floor space by now) under the rig as it was just stood. Read only: nothing of the game's is moved
  const _dk = new THREE.Vector3(), _dh = new THREE.Vector3(), _dv = [new THREE.Matrix4(), new THREE.Matrix4()], _dp = [new THREE.Matrix4(), new THREE.Matrix4()], _dm = new THREE.Matrix4(), _dq = new THREE.Quaternion();
  function tabletDock() {
    const t = G.tablet.group, slab = t.children[0], q = slab?.geometry?.parameters, cams = renderer.xr.getCamera().cameras;
    if (!q || !t.visible || !t.parent || cams.length !== 2) return null;
    t.updateWorldMatrix(true, true); _dm.compose(_dk.fromArray(XR.words.dock.raised), _dq.identity(), t.scale).premultiply(t.parent.matrixWorld);
    const corners = [], moving = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) { corners.push(_dk.set((sx * q.width) / 2, (sy * q.height) / 2, (sz * q.depth) / 2).applyMatrix4(slab.matrix).applyMatrix4(_dm).toArray()); moving.push(slab.localToWorld(_dk.set((sx * q.width) / 2, (sy * q.height) / 2, (sz * q.depth) / 2)).toArray()); }
    return { slab: corners, moving, ...promptEyes(cams) };
  }
  // R678: the same two render transforms, even with no tablet on screen.
  function promptEyes(cams) {
    if (cams.length !== 2) return null;
    _dh.set(0, 0, 0);
    cams.forEach((c, i) => { _dv[i].multiplyMatrices(session.rig.matrixWorld, c.matrix); _dh.add(_dk.setFromMatrixPosition(_dv[i])); _dv[i].invert(); _dp[i].multiplyMatrices(c.projectionMatrix, _dv[i]); });
    const whole = (points, lim) => points.every((p) => cams.every((c, i) => { _dk.fromArray(p).applyMatrix4(_dv[i]); if (!(_dk.z < 0)) return false; _dk.applyMatrix4(c.projectionMatrix); return Math.abs(_dk.x) <= lim && Math.abs(_dk.y) <= lim; }));
    return { head: _dh.multiplyScalar(0.5).toArray(), whole, see: cams.map((c, i) => ({ m: _dp[i], x: 1 / c.projectionMatrix.elements[0], y: 1 / c.projectionMatrix.elements[5] })) };
  }
  // Is the whole tablet inside each eye's picture? For each eye: the corner furthest out (1 is the picture's edge, less
  // is inside), whether all four are in front of the eye, and how far the tablet's face is turned away from that eye.
  const _tt = new THREE.Vector3(), _tn = new THREE.Vector3(), _te = new THREE.Vector3();
  function tabletInEyes() {
    const t = G.tablet.group, slab = t.children[0], q = slab?.geometry?.parameters;
    const cams = session.presenting ? renderer.xr.getCamera().cameras : [];
    if (!q || !t.visible || cams.length !== 2) return null;
    t.updateWorldMatrix(true, true);
    return cams.map((c) => {
      let worst = 0, front = true;
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        slab.localToWorld(_tt.set((sx * q.width) / 2, (sy * q.height) / 2, 0)).applyMatrix4(c.matrixWorldInverse);
        if (_tt.z >= 0) front = false;
        _tt.applyMatrix4(c.projectionMatrix); worst = Math.max(worst, Math.abs(_tt.x), Math.abs(_tt.y));
      }
      slab.getWorldPosition(_tt); _tn.set(0, 0, 1).transformDirection(slab.matrixWorld); _te.setFromMatrixPosition(c.matrixWorld).sub(_tt).normalize();
      return { worst, front, turned: deg(Math.acos(Math.max(-1, Math.min(1, _tn.dot(_te))))) };
    });
  }
  function state() {
    const b = body.state, g = gb.state, a = clock.alpha, who = ['statue', 'lamp', 'listener'].indexOf(G.caught()?.who);
    const cr = who >= 0 ? G.creatures.rigs[who] : null, ch = cr ? cr.head.getWorldPosition(new THREE.Vector3()) : null;
    return {
      presenting: session.presenting, views: session.presenting ? renderer.xr.getCamera().cameras.length : 0, tier: o.tier(), step: clock.step, hold: test.hold ? test.per : 0,
      phase: G.phase, source: G.source.name, counts: { ...n },
      head: head(),
      rig: { x: session.rig.position.x, y: session.rig.position.y, z: session.rig.position.z, yaw: deg(session.rig.rotation.y) },
      // the game's body, and where it is drawn for this picture
      game: { x: g.x, z: g.z, shownX: g.px + (g.x - g.px) * a, shownZ: g.pz + (g.z - g.pz) * a, yaw: deg(g.yaw), pitch: deg(g.pitch), eye: g.eye, pace: g.pace, crouch: g.crouch, torch: g.torch, tablet: g.tablet, cam: g.cam,
        speed: Math.hypot(g.x - g.px, g.z - g.pz) / BODY_DT, phase: g.phase, holding: g.holding, hidden: g.hidden, focus: g.focus ? { kind: g.focus.kind, i: g.focus.i } : null, prompt: g.prompt, steps: g.steps },
      body: { eye: b.eye, standing: b.standing, crouched: b.crouched, low: b.low, hideEye: b.hideEye, lift: b.lift, rise: b.rise, pace: b.pace, following: b.following, followed: { ...b.followed }, lean: b.lean, dark: b.dark, look: deg(b.look), turned: deg(b.turned), hx: b.hx, hz: b.hz },
      wish: { pace: wish.pace, turn: wish.turn, crouch: wish.crouch, flashlight: wish.flashlight, grab: wish.grab, use: wish.use, tablet: wish.tablet, hands: (wish.hands.left ? 1 : 0) + (wish.hands.right ? 1 : 0) },
      asked: source.asked, intent: source.last, thrown: source.thrown, swing: { ...wish.swing },
      hands: { near: hands.state.near, canTake: hands.state.canTake, buzz: { ...hands.state.buzz }, left: hands.state.hand, leftShown: hands.shapes.left.visible, rightShown: hands.shapes.right.visible, torch: hands.state.torch, curls: hands.curls(), drawn: hands.state.drawn, gloves: hands.state.gloves, warm: { ...hands.state.warm }, warmAt: { ...hands.state.warmAt }, shots: hands.state.shots,
        tabletOnHand: G.tablet.group.parent === hands.shapes.holder, tabletShown: G.tablet.group.visible, tabletAt: G.tablet.group.getWorldPosition(new THREE.Vector3()).toArray(), tabletDrawnIn: hands.state.tabletDrawnIn, heldAt: hands.state.heldAt,
        rightAt: hands.shapes.right.visible ? hands.shapes.right.getWorldPosition(new THREE.Vector3()).toArray() : null,      // the right hand on the map [x, y, z]
        // resting on the floor of a hiding spot that lowered the rig: how far each hand is drawn over the controller's place, that floor
        // in the headset's floor space, where the two shapes are in that space, and the lowest point of each shape over the game's floor
        rest: { ...hands.state.rest }, floor: hands.state.floor, inRig: { left: hands.shapes.left.visible ? hands.shapes.left.position.toArray() : null, right: hands.shapes.right.visible ? hands.shapes.right.position.toArray() : null },
        lowest: { left: hands.shapes.left.visible ? new THREE.Box3().setFromObject(hands.shapes.left, true).min.y : null, right: hands.shapes.right.visible ? new THREE.Box3().setFromObject(hands.shapes.right, true).min.y : null } },
      veil: { ...veil.state, cut },
      hide: { ...hide.state, look: deg(hide.state.look) },
      view: flatView ? { x: flatView.pos[0], z: flatView.pos[2], yaw: deg(flatView.yaw) } : null,      // the flat game's view of this instant
      tablet: { shown: G.tablet.shown, eyes: tabletInEyes() },
      headset: { ...headset, foveation: session.presenting ? renderer.xr.getFoveation() ?? null : null, rate: session.session?.frameRate ?? null },
      seen: { ...seen }, paused: G.screens.paused,
      // holding the pace: the share asked of each eye, how often it changed, and the size each eye was drawn at
      pace: { share: share(), asked: pace.asked, asks: pace.asks, ticks: pace.ticks, can: pace.can, eyes: session.presenting ? renderer.xr.getCamera().cameras.map((e) => [e.viewport.z, e.viewport.w]) : [] },
      probe: { ...probe.state },
      words: { ...words.state, at: words.where() },
      fix: fix.state(), way: way.state(),
      drawn: { ...drawn },
      tune: tune.report(),
      settings: { ...settings.report(), seat: { mode: XR.seat.mode, by: b.seat, head: seatHead }, light: XR.hands.light, mirrored: [hands.shapes.left.scale.x, hands.shapes.right.scale.x] },
      catch: cr ? { who, shown: cr.root.visible, head: ch.toArray(), aim: catchAim, steps: n.caughtSteps } : null,
      torch: torch ? { on: torch.visible, pos: torch.position.toArray(), aim: torch.target.position.toArray() } : null,
      canvas: { width: renderer.domElement.width, height: renderer.domElement.height },
    };
  }
  // ---- for the check only: how near the parts of a figure are to each eye (R162, R190). The doors partsNear and jointsTest ----
  // A figure made of boxes, each a mesh of its own, is read as its meshes lie. A figure that is ONE mesh on joints (R190) is read
  // where its joints have moved its corners, which is where the graphics card draws them, and not as they lie at rest. For such a
  // mesh a part is named from the figure's list of shapes, rig.shapes: { name, joint (the joint itself, its name, or its place in
  // the mesh's list of joints; `on` may hold the joint itself), box: [x, y, z] or ball: one radius or three half widths, at: [x, y, z]
  // in the joint's own frame }: each triangle belongs to
  // the joint that carries most of its three corners. Whether an eye is inside it is read from its skin when the mesh is closed
  // (every edge shared by an even number of triangles): on a line from the eye, the times the skin is left less the times it is
  // entered is the number of shells the eye is in, so shells that overlap are read right. When the mesh is not closed it is read
  // from the listed boxes and balls, and when there are none of those either the reading says so ('none').
  const closedOf = new WeakMap();
  const isClosed = (g) => {
    if (!closedOf.has(g)) {
      const pos = g.attributes.position, ix = g.index, n = ix ? ix.count : pos.count, edges = new Map();
      const at = (i) => `${Math.round(pos.getX(i) * 1e5)},${Math.round(pos.getY(i) * 1e5)},${Math.round(pos.getZ(i) * 1e5)}`;
      for (let k = 0; k + 2 < n; k += 3) {
        const t = [0, 1, 2].map((q) => at(ix ? ix.getX(k + q) : k + q));
        for (let q = 0; q < 3; q++) { const a = t[q], b = t[(q + 1) % 3]; if (a === b) continue; const e = a < b ? `${a}|${b}` : `${b}|${a}`; edges.set(e, (edges.get(e) ?? 0) + 1); }
      }
      let ok = edges.size > 0; for (const c of edges.values()) if (c % 2 !== 0) { ok = false; break; }
      closedOf.set(g, ok);
    }
    return closedOf.get(g);
  };
  const partsOf = (rig, rays = 12) => {
    const cams = session.presenting ? renderer.xr.getCamera().cameras : null; if (!rig || !cams?.length) return null;
    rig.root.updateWorldMatrix(true, true);
    const keyOf = new Map(); for (const [k, v] of Object.entries(rig)) for (const o of Array.isArray(v) ? v : [v]) if (o?.isObject3D && o !== rig.root) keyOf.set(o, k);
    const shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
    const meshes = []; rig.root.traverse((o) => { if (o.isMesh && shown(o)) meshes.push(o); });
    const nameOf = (o) => {
      let k = 'body'; for (let q = o; q && q !== rig.root; q = q.parent) if (keyOf.has(q)) { k = keyOf.get(q); break; }
      const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); const z = g.boundingBox.getSize(new THREE.Vector3()).multiply(o.scale);
      return `${k} ${[z.x, z.y, z.z].map((v) => +Math.abs(v).toFixed(3)).join(' x ')}`;
    };
    // a mesh on joints: its own way back from the world is made fresh, as the next picture makes it (its joints are read where
    // they are now), and the round and the box it keeps of its last pose are set aside while it is read (the library tests a
    // line against them first) and put back after
    const jointed = meshes.filter((m) => m.isSkinnedMesh), shapes = Array.isArray(rig.shapes) ? rig.shapes : [];
    const kept = jointed.map((m) => {
      if (m.bindMode === 'attached') m.bindMatrixInverse.copy(m.matrixWorld).invert();
      const k = { m, s: m.boundingSphere, b: m.boundingBox }; m.boundingSphere = null; m.boundingBox = null; return k;
    });
    const jointOf = (m, s) => (typeof s.joint === 'string' ? m.skeleton.bones.find((q) => q.name === s.joint) : Number.isInteger(s.joint) ? m.skeleton.bones[s.joint] : s.joint) ?? null;
    const halfOf = (s) => (Array.isArray(s.ball) && s.ball.length === 3 && s.ball.every((v) => v > 0) ? s.ball : s.ball > 0 ? [s.ball, s.ball, s.ball] : null);   // a ball: one radius, or three half widths (an egg)
    const sizeOf = (s) => (Array.isArray(s.box) ? s.box : halfOf(s) ? halfOf(s).map((v) => 2 * v) : null);
    const restSizes = new Map();
    const restSize = (m, j) => {                                // no listed shape on this joint: the size of the corners it carries most of, at rest
      const key = `${m.uuid}:${j}`;
      if (!restSizes.has(key)) {
        const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, pos = m.geometry.attributes.position, box = new THREE.Box3(), v = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) { let top = 0; for (let k = 1; k < 4; k++) if (sw.getComponent(i, k) > sw.getComponent(i, top)) top = k; if (si.getComponent(i, top) === j) box.expandByPoint(v.fromBufferAttribute(pos, i)); }
        const z = box.isEmpty() ? new THREE.Vector3() : box.getSize(new THREE.Vector3()); restSizes.set(key, [z.x, z.y, z.z]);
      }
      return restSizes.get(key);
    };
    const said = (name, z) => `${String(name).trim().replace(/\s+/g, ' ') || 'part'} ${z.map((v) => +Math.abs(v).toFixed(3)).join(' x ')}`;
    const triName = (m, a, b, c) => {                           // the joint that carries most of a triangle's three corners, and its listed shape
      const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, w = new Map();
      for (const v of [a, b, c]) for (let k = 0; k < 4; k++) { const i = si.getComponent(v, k); w.set(i, (w.get(i) ?? 0) + sw.getComponent(v, k)); }
      let j = 0, top = -1; for (const [i, x] of w) if (x > top) { top = x; j = i; }
      const bone = m.skeleton.bones[j], s = shapes.find((q) => jointOf(m, q) === bone);
      return said(s?.name ?? (bone?.name || `joint ${j}`), (s && sizeOf(s)) ?? restSize(m, j));
    };
    const inJoint = new THREE.Matrix4(), q3 = new THREE.Vector3();
    const inShapes = (m, at) => shapes.filter((s) => {          // the listed boxes and balls the eye is in, each in its joint's own frame
      const j = jointOf(m, s), z = sizeOf(s); if (!j || !z) return false;
      const o = s.at ?? [0, 0, 0]; q3.copy(at).applyMatrix4(inJoint.copy(j.matrixWorld).invert()); q3.set(q3.x - o[0], q3.y - o[1], q3.z - o[2]);
      return Array.isArray(s.box) ? Math.abs(q3.x) <= z[0] / 2 && Math.abs(q3.y) <= z[1] / 2 && Math.abs(q3.z) <= z[2] / 2 : Math.hypot(q3.x / (z[0] / 2), q3.y / (z[1] / 2), q3.z / (z[2] / 2)) <= 1;
    }).map((s) => said(s.name ?? 'part', sizeOf(s)));
    const listed = (m) => shapes.some((s) => jointOf(m, s) && sizeOf(s));
    const how = !jointed.length ? null : jointed.every((m) => isClosed(m.geometry)) ? 'skin' : jointed.every((m) => isClosed(m.geometry) || listed(m)) ? 'shapes' : 'none';
    const rc = new THREE.Raycaster(); rc.near = 0; rc.layers.enableAll();
    const lines = [[0.36, 0.48, 0.8], [-0.6, 0.64, -0.48], [0.8, -0.36, 0.48]].map((d) => new THREE.Vector3(...d).normalize());
    const tri = new THREE.Triangle(), p = new THREE.Vector3(), ndc = new THREE.Vector2(), fwd = new THREE.Vector3(), nrm = new THREE.Vector3();
    const eyes = cams.map((c) => {
      const at = new THREE.Vector3().setFromMatrixPosition(c.matrixWorld), inside = []; let nearest = null, part = null;
      for (const m of meshes) {
        const jo = m.isSkinnedMesh, closed = jo ? isClosed(m.geometry) : true;
        const mats = Array.isArray(m.material) ? m.material : [m.material], was = mats.map((x) => x.side); mats.forEach((x) => { x.side = THREE.DoubleSide; });
        let odd = 0;
        for (const d of lines) {
          rc.set(at, d); const hits = rc.intersectObject(m, false);
          if (!jo) { if (hits.length % 2 === 1) odd++; continue; }
          let shells = 0; for (const h of hits) shells += nrm.copy(h.face.normal).transformDirection(m.matrixWorld).dot(d) > 0 ? 1 : -1;
          if (shells > 0) odd++;
        }
        mats.forEach((x, k) => { x.side = was[k]; });
        const pos = m.geometry.attributes.position, ix = m.geometry.index, n = ix ? ix.count : pos.count; let best = Infinity, bestAt = -1;
        for (let k = 0; k + 2 < n; k += 3) {
          if (jo) { m.getVertexPosition(ix ? ix.getX(k) : k, tri.a).applyMatrix4(m.matrixWorld); m.getVertexPosition(ix ? ix.getX(k + 1) : k + 1, tri.b).applyMatrix4(m.matrixWorld); m.getVertexPosition(ix ? ix.getX(k + 2) : k + 2, tri.c).applyMatrix4(m.matrixWorld); }
          else { tri.a.fromBufferAttribute(pos, ix ? ix.getX(k) : k).applyMatrix4(m.matrixWorld); tri.b.fromBufferAttribute(pos, ix ? ix.getX(k + 1) : k + 1).applyMatrix4(m.matrixWorld); tri.c.fromBufferAttribute(pos, ix ? ix.getX(k + 2) : k + 2).applyMatrix4(m.matrixWorld); }
          const d = tri.closestPointToPoint(at, p).distanceTo(at); if (d < best) { best = d; bestAt = k; }
        }
        const called = !jo ? nameOf(m) : bestAt < 0 ? said('part', [0, 0, 0]) : triName(m, ix ? ix.getX(bestAt) : bestAt, ix ? ix.getX(bestAt + 1) : bestAt + 1, ix ? ix.getX(bestAt + 2) : bestAt + 2);
        if (!jo || closed) { if (odd >= 2) inside.push(called); } else inside.push(...inShapes(m, at));
        if (nearest === null || best < nearest) { nearest = best; part = called; }
      }
      fwd.set(0, 0, -1).transformDirection(c.matrixWorld); let cut = 0, cutPart = null, cutNear = null;
      for (let j = 0; j < rays; j++) for (let i = 0; i < rays; i++) {
        rc.setFromCamera(ndc.set(((i + 0.5) / rays) * 2 - 1, 1 - ((j + 0.5) / rays) * 2), c);
        const h = rc.intersectObjects(meshes, false)[0]; if (!h) continue;
        const deep = h.distance * rc.ray.direction.dot(fwd);
        if (deep < c.near) { cut++; if (cutNear === null || deep < cutNear) { cutNear = deep; cutPart = h.object.isSkinnedMesh ? triName(h.object, h.face.a, h.face.b, h.face.c) : nameOf(h.object); } }
      }
      const parts = meshes.reduce((n, m) => n + (m.isSkinnedMesh ? Math.max(1, shapes.filter((s) => jointOf(m, s)).length || m.skeleton.bones.length) : 1), 0);
      return { inside, nearest, part, cut, cutPart, lines: rays * rays, near: c.near, parts,
        ...(how ? { joints: { meshes: jointed.length, triangles: jointed.reduce((n, m) => n + (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3, 0), corners: jointed.reduce((n, m) => n + m.geometry.attributes.position.count, 0), inside: how, shapes: shapes.length } } : {}) };
    });
    for (const k of kept) { k.m.boundingSphere = k.s; k.m.boundingBox = k.b; }
    return eyes;
  };
  // The small figure of the check's own (R190): one mesh on two joints, set before the eyes as the left eye looks, never put
  // into the scene. A trunk (a box 0.2 by 0.2 by 0.1 m) hangs on the first joint, 0.2 m under the eyes and 0.45 m ahead. A flap
  // (a box 0.2 by 0.02 by 0.4 m) hangs on the second, hinged 0.2 m under the eyes and 0.3 m ahead; at rest it lies ahead, away
  // from the eyes and through the trunk. The flap's joint is turned so that the flap lies through both eyes, and 4 degrees short
  // of that. What the reading must give is worked out here by hand from the joint's own turn and place, not from the mesh: the
  // eye's distance to the two boxes. It is read twice: with the mesh closed, and with the hinge end of the flap left open.
  const jointsTest = () => {
    const cams = session.presenting ? renderer.xr.getCamera().cameras : null; if (!cams?.length) return null;
    const eyes = cams.map((c) => new THREE.Vector3().setFromMatrixPosition(c.matrixWorld)), mid = eyes.reduce((s, e) => s.add(e), new THREE.Vector3()).multiplyScalar(1 / eyes.length);
    const turned = new THREE.Quaternion().setFromRotationMatrix(cams[0].matrixWorld);
    const A = [0, -0.2, -0.45], B = [0, 0, 0.15], TRUNK = [0.2, 0.2, 0.1], FLAP = [0.2, 0.02, 0.4], aim = Math.PI - Math.atan2(0.2, 0.3);
    const make = (open) => {
      const root = new THREE.Group(); root.position.copy(mid); root.quaternion.copy(turned);
      const trunk = new THREE.Bone(); trunk.name = 'trunk'; trunk.position.set(...A); root.add(trunk);
      const flap = new THREE.Bone(); flap.name = 'flap'; flap.position.set(...B); trunk.add(flap);
      const pos = [], si = [], sw = [];
      const put = (size, at, joint, leaveOut) => {
        const g = new THREE.BoxGeometry(...size).toNonIndexed(), q = g.attributes.position;
        for (let k = 0; k < q.count; k += 3) {
          const t = [0, 1, 2].map((n) => [q.getX(k + n) + at[0], q.getY(k + n) + at[1], q.getZ(k + n) + at[2]]);
          if (leaveOut && t.every((v) => Math.abs(v[2] - leaveOut) < 1e-6)) continue;
          for (const v of t) { pos.push(...v); si.push(joint, 0, 0, 0); sw.push(1, 0, 0, 0); }
        }
        g.dispose();
      };
      put(TRUNK, A, 0, null);
      put(FLAP, [0, A[1] + B[1], A[2] + B[2] - FLAP[2] / 2], 1, open ? A[2] + B[2] : null);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
      const mesh = new THREE.SkinnedMesh(geo, new THREE.MeshBasicMaterial()); root.add(mesh);
      root.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton([trunk, flap]));
      return { root, mesh, trunk, flap, shapes: [{ name: 'trunk', joint: 'trunk', box: TRUNK, at: [0, 0, 0] }, { name: 'flap', joint: flap, box: FLAP, at: [0, 0, -FLAP[2] / 2] }] };
    };
    // by hand: the eye in a joint's own frame, from the figure's place and turn, the joints' places and the flap's turn alone
    const want = (deg) => eyes.map((e) => {
      const rootM = new THREE.Matrix4().compose(mid, turned, new THREE.Vector3(1, 1, 1));
      const trunkM = rootM.clone().multiply(new THREE.Matrix4().makeTranslation(...A));
      const flapM = trunkM.clone().multiply(new THREE.Matrix4().makeTranslation(...B)).multiply(new THREE.Matrix4().makeRotationX((deg * Math.PI) / 180));
      const box = (M, size, at) => {
        const q = e.clone().applyMatrix4(M.clone().invert()), d = [q.x - at[0], q.y - at[1], q.z - at[2]].map((v, k) => Math.abs(v) - size[k] / 2);
        const inside = d.every((v) => v <= 0);
        return { inside, far: inside ? Math.min(...d.map((v) => -v)) : Math.hypot(...d.map((v) => Math.max(v, 0))) };
      };
      const t = box(trunkM, TRUNK, [0, 0, 0]), f = box(flapM, FLAP, [0, 0, -FLAP[2] / 2]);
      return { nearest: Math.min(t.far, f.far), part: f.far <= t.far ? 'flap' : 'trunk', inside: [...(t.inside ? ['trunk'] : []), ...(f.inside ? ['flap'] : [])] };
    });
    const out = { eyes: eyes.map((e) => e.toArray()), aim: (aim * 180) / Math.PI, poses: [] };
    const figs = { closed: make(false), open: make(true) };
    for (const [how, deg] of [['at rest', 0], ['the flap turned through the eyes', (aim * 180) / Math.PI], ['the flap turned 4 degrees short of the eyes', (aim * 180) / Math.PI - 4]]) {
      const pose = { how, deg, want: want(deg) };
      for (const [k, f] of Object.entries(figs)) { f.flap.rotation.x = (deg * Math.PI) / 180; pose[k] = partsOf(f, 12); }
      out.poses.push(pose);
    }
    for (const f of Object.values(figs)) { f.mesh.geometry.dispose(); f.mesh.material.dispose(); f.mesh.skeleton.dispose(); }
    return out;
  };
  window.__gameXR = {
    enter: () => session.enter(), leave: () => session.leave(), state,
    probe: () => new Promise((res, rej) => { probeWanted = res; setTimeout(() => rej(new Error('no headset frame was drawn in 120 s')), 120000); }),
    // the next picture as the headset is given it (both eyes side by side), read in the frame that drew it, with the state of that frame
    picture: (type = 'image/jpeg', quality = 0.88) => new Promise((done) => { pictureWanted = { done, type, quality }; }),
    // resolves once the game has gone on `steps` steps of 1/60 s and a picture has been drawn after them
    // (the check measures against the game's own steps, never against seconds)
    // With the night held (`hold`): `steps` rounded up to whole pictures of `per` steps each, and the answer is the state
    // of the last of them, read when it has been drawn; after(0) is one picture with no step.
    after: (steps) => new Promise((res) => {
      if (test.hold && session.presenting) {
        const w = { left: Math.ceil(Math.max(0, steps) / test.per), took: false, res };
        test.wants.push(w);
        const t = setInterval(() => { if (!test.wants.includes(w)) clearInterval(t); else if (!session.presenting || !test.hold) { clearInterval(t); test.wants = test.wants.filter((x) => x !== w); res(state()); } }, 50);
        return;
      }
      const to = clock.step + steps; let pic = -1;
      const t = setInterval(() => {
        if (G.screens.paused && (!session.presenting || guideBoard)) { clearInterval(t); res(state()); return; }
        if (clock.step >= to) { if (pic < 0) pic = n.pictures; if (n.pictures > pic || !session.presenting) { clearInterval(t); res(state()); } }
      }, 5);
    }),
    // for the check only: stands the body at a place (the game's own test door, game.put) with the head over it, looking `lookDeg`
    place: (x, z, lookDeg = 180) => { const ok = G.put(x, z); if (ok) body.place(x, z, THREE.MathUtils.degToRad(lookDeg)); return ok && state(); },
    // for the check only: a creature's stand-in is drawn at a place of the check's choosing, facing `yawDeg`, in every picture until
    // stand() is called with nothing. The night knows nothing of it: the creature itself is where the rules have it.
    stand: (who = -1, x = 0, z = 0, yawDeg = 0) => { stoodAt = who >= 0 ? { who, x, z, yaw: THREE.MathUtils.degToRad(yawDeg) } : null; return !!stoodAt; },
    // for the check only: the night is held for the check. From here on the clock on the wall steps nothing in the headset:
    // a picture the check asks for with `after` is `per` steps of the game (1/60 s each; 10: a headset that draws six pictures a
    // second, steadily), and every other picture is none. So the same check takes the same steps on a machine that draws a
    // picture in a tenth of a second and on one that needs ten seconds. The flat game is not held.
    // Off for a player, always: nothing in the game calls this, and it does nothing on a page that does not carry the check's
    // emulated headset (`window.__headset`, which tools/xrtest.mjs puts into its own test browser before the page loads).
    hold: (on = true, per = 10) => { if (window.__headset) { test.hold = !!on; test.per = Math.min(60, Math.max(1, Math.round(per))); } return state(); },
    // for the check only: the parts of a creature's stand-in are left out of the drawing, or put back (its lights stay). The game's own
    // door for that (game.leaveOut) does not reach a catch, where the lunge shows the creature again in every picture. Answers how many parts.
    leaveOut: (who, out = true) => { let k = 0; G.creatures.rigs[who]?.root.traverse((q) => { if (q.isLight) return; if (out) { q.userData.xrMask ??= q.layers.mask; q.layers.set(31); } else if (q.userData.xrMask !== undefined) { q.layers.mask = q.userData.xrMask; delete q.userData.xrMask; } k++; }); return k; },
    // for the check only (it does nothing without the emulated headset): the game's flashlight is left out of the pictures from
    // here on, or put back, to see what it lights. Only the drawn light: what the rules are given is not touched
    lightOut: (out = true) => { test.noLight = !!out && !!window.__headset; return test.noLight; },
    // for the check only (it does nothing without the emulated headset): the two hands' shapes are left out of the drawing, or put
    // back, to see what of a picture is the hands. Answers how many parts
    // for the check only (tools/xrglove.mjs): where the end of the first finger and the torch in the hand are drawn (hands.js, drawnAt)
    handsDrawn: () => hands.drawnAt(),
    handsOut: (out = true) => { let k = 0; if (!window.__headset) return 0; hands.leaveOut(out); for (const o of [hands.shapes.left, hands.shapes.right]) o.traverse((q) => { if (out) { q.userData.xrMask ??= q.layers.mask; q.layers.set(31); } else if (q.userData.xrMask !== undefined) { q.layers.mask = q.userData.xrMask; delete q.userData.xrMask; } k++; }); return k; },
    // for the check only (R141): the turn the shell's opening and the head rig are given at hiding spot `i` (hide.lookOut, the very
    // function they use), the way out's turn, and whether the first is the spot's own look point. Degrees; 0 looks along -z.
    hideAim: (i) => { const h = gb.hides[i]; return h ? { look: deg(hide.lookOut(h)), wayOut: deg(hide.wayOut(h)), aimed: hide.aim(h)[2] } : null; },
    // for the check only (R250; it does nothing without the emulated headset): hiding spot `i` is given an eye height of its own for
    // this page (metres over the floor; null: none, the game's own again), in the place of the one the game's hide carries (R251), and a
    // height of what is over the eye (`roof`; null: none). Answers what the spot then has. Neither the game's data nor its hides are
    // touched: the trial is kept here, so the game's own body and the flat page do not know of it
    hideEye: (i, eye = null, roof) => { const h = gb.hides[i]; if (!h || !window.__headset) return null; if (eye === null) delete test.eyes[i]; else test.eyes[i] = +eye; if (roof === null) delete test.roofs[i]; else if (roof !== undefined) test.roofs[i] = +roof;
      return { code: h.code, eye: eyeOf(i), roof: roofOf(i) ?? null, theGames: h.eye ?? null }; },
    // for the check only: which squares of each eye's picture show the head of a creature's stand-in. Each eye's picture is cut
    // into `across` by `down` squares, counted from the top left along the rows; a square counts when the line from that eye
    // through its middle meets the head (the head is a ball pulled to an egg, so this is exact, but for what stands in front of it).
    // A head that is a mesh of its own is that ball: one metre round in its own frame, pulled to its size by the mesh. On a figure
    // that is ONE mesh on joints (R137) the head is a joint, and a joint has no size: there the size is the listed shape that hangs
    // from that joint (rig.shapes: a ball's one radius or three half widths, or a box's width, height and depth, and where its
    // middle is from the joint). A joint with no listed shape answers null: no square is said to show a head that has no size.
    headIn: (who, across, down) => {
      const rig = G.creatures.rigs[who], h = rig?.head; if (!h || !session.presenting) return null;
      h.updateWorldMatrix(true, false); const inv = new THREE.Matrix4().copy(h.matrixWorld), un = new THREE.Matrix4(); let boxed = false;
      if (!h.isMesh) {
        const s = (Array.isArray(rig.shapes) ? rig.shapes : []).find((q) => q.on === h || q.joint === h || (typeof q.joint === 'string' && q.joint !== '' && q.joint === h.name));
        const half = !s ? null : Array.isArray(s.box) ? s.box.map((v) => v / 2) : Array.isArray(s.ball) ? s.ball : s.ball > 0 ? [s.ball, s.ball, s.ball] : null;
        if (!half || half.length !== 3 || !half.every((v) => v > 0)) return null;
        const o = s.at ?? [0, 0, 0]; boxed = Array.isArray(s.box);
        inv.multiply(new THREE.Matrix4().makeTranslation(o[0], o[1], o[2])).multiply(new THREE.Matrix4().makeScale(half[0], half[1], half[2]));   // the shape as a ball of 1, or a box of 1 each way, in its own frame
      }
      inv.invert();
      return renderer.xr.getCamera().cameras.map((c) => {
        const at = new THREE.Vector3().setFromMatrixPosition(c.matrixWorld), o = at.clone().applyMatrix4(inv), d = new THREE.Vector3(), list = [];
        un.copy(c.projectionMatrix).invert();
        for (let y = 0; y < down; y++) for (let x = 0; x < across; x++) {
          d.set(((x + 0.5) / across) * 2 - 1, 1 - ((y + 0.5) / down) * 2, 0.5).applyMatrix4(un).applyMatrix4(c.matrixWorld).applyMatrix4(inv).sub(o);
          if (boxed) {                                            // a box: the line is inside all three pairs of sides at once, ahead of the eye
            let t0 = 0, t1 = Infinity;
            for (const k of ['x', 'y', 'z']) { if (Math.abs(d[k]) < 1e-12) { if (Math.abs(o[k]) > 1) t1 = -1; continue; } const u = (-1 - o[k]) / d[k], v = (1 - o[k]) / d[k]; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); }
            if (t1 >= t0) list.push(y * across + x);
            continue;
          }
          const b = o.dot(d), a = d.lengthSq();
          if (b < 0 && b * b - a * (o.lengthSq() - 1) >= 0) list.push(y * across + x);
        }
        return list;
      });
    },
    // for the check only (xr-32): where the prompt's board is in each eye's picture, worked out from where it lies and from the
    // eye's own lens, not from the picture. For each eye: the board's left and right ends and its top and bottom as shares of the
    // picture (across from the left, down from the top: under 0 or over 1 is outside it), and `whole`: its four corners are all in
    // front of the eye and inside the picture. null: no prompt is up, or no headset is on. Nothing is drawn or changed.
    promptIn: (board) => {
      const m = board === 'pause' ? words.boards.big.mesh : words.boards.small.mesh;
      if (!m.visible || !session.presenting || (board === 'pause' && !guideBoard)) return null;
      m.updateWorldMatrix(true, false); const w = m.geometry.parameters.width / 2, h = m.geometry.parameters.height / 2, to = new THREE.Matrix4(), p = new THREE.Vector4();
      return renderer.xr.getCamera().cameras.map((c) => {
        to.copy(c.matrixWorld).invert().premultiply(c.projectionMatrix).multiply(m.matrixWorld);
        const pts = [[-w, -h], [w, -h], [-w, h], [w, h]].map(([x, y]) => { p.set(x, y, 0, 1).applyMatrix4(to); return { ahead: p.w > 1e-6, x: (p.x / p.w + 1) / 2, y: (1 - p.y / p.w) / 2 }; });
        const xs = pts.map((q) => q.x), ys = pts.map((q) => q.y), ahead = pts.every((q) => q.ahead), n = (v) => Math.round(v * 1000) / 1000;
        return { ahead, across: ahead ? [n(Math.min(...xs)), n(Math.max(...xs))] : null, down: ahead ? [n(Math.min(...ys)), n(Math.max(...ys))] : null,
          whole: ahead && Math.min(...xs) >= 0 && Math.max(...xs) <= 1 && Math.min(...ys) >= 0 && Math.max(...ys) <= 1 };
      });
    },
    // for the check only (R162): how near the parts of a creature's stand-in are to each eye, as the creature stands now. For each
    // eye: the parts the eye is inside of; the nearest any part's skin is to the eye, all round it (every triangle of every part);
    // and, on `rays` by `rays` lines through that eye's picture, how many meet a part nearer than the eye draws from (the camera's
    // near: such a face is cut open in the picture). "Inside" is read by counting: a line from the eye crosses the skin of a closed
    // part an odd number of times when the eye is in it (three lines, two must agree), so it holds for any closed shape. A part is
    // named by the rig's own name for it or for what carries it (src/creatures/standins.js) and by its true size in metres.
    // Nothing is drawn, and nothing is left changed. The reading itself is partsOf, above this list of doors.
    partsNear: (who, rays = 12) => partsOf(G.creatures.rigs[who], rays),
    // for the check only (R190): the same reading proved on a small figure of the check's own, one mesh on two joints, which is
    // never put into the scene and never drawn. See jointsTest above this list of doors.
    jointsTest: () => jointsTest(),
    numbers: XR,
    // for the check only: the numbers in force (the ones the tuning panel changes; config/rules.json is not touched),
    // and a way to wake every creature now, so that a check need not wait half a night for a catch
    rules: live,
    log: () => G.log(),                                      // the night's log, as the tuning panel saves it
    wake: (only = -1) => { const s = G.session; if (!s || s.over) return false; for (const c of s.night.C) if (!c.awake && (only < 0 || c.i === only)) c.wakeAt = 0; return true; },     // all of them, or the one named (0 the Statue)
  };

  return { frame, session, input, body, hands, words, veil, hide, source };
}

// R725. Only a Statue catch during entry at H17. Open the front for the visible
// catch, not for ordinary hiding. Undo both drawing changes on leave or black.
function interrupted(phase, state, spot, catchNow) {
  if (phase !== 'caught' || state.phase !== 'entering' || spot?.code !== 'H17' ||
      catchNow?.who !== 'statue' || catchNow.black !== false) return null;
  const box = spot.piece;
  return box?.room === 'antiq' && box.id === 'sarcophagus' && box.shape === 'rect' ? box : null;
}

// The room export is a solid block. Give just those faces backs and swing the front
// out of the opening. Keep the original geometry for the next night.
function hinge(g, box, hand) {
  const p = g.attributes.position, n = g.attributes.normal, ix = g.index;
  if (!ix || !n || g.groups.length || !['left', 'right'].includes(hand)) return null;
  const x0 = Math.fround(box.x0), x1 = Math.fround(box.x1);
  const z0 = Math.fround(box.y0), z1 = Math.fround(box.y1), top = Math.fround(box.h);
  const shell = [], fixed = new Set(), moving = new Set(), rim = new Map();
  const within = i => p.getX(i) >= x0 && p.getX(i) <= x1 && p.getZ(i) >= z0 &&
    p.getZ(i) <= z1 && p.getY(i) >= 0 && p.getY(i) <= top;
  let panels = 0;
  for (let j = 0; j < ix.count; j += 3) {
    const ids = [ix.getX(j), ix.getX(j + 1), ix.getX(j + 2)];
    const here = ids.every(within), front = here && ids.every(i => p.getZ(i) === z0 && n.getZ(i) === -1);
    if (front) panels++;
    if (here) shell.push(j);
    for (const i of ids) {
      (front ? moving : fixed).add(i);
      if (here && !rim.has(i)) rim.set(i, p.count + rim.size);
    }
  }
  // Fail closed on another room export or a seam shared with the jamb.
  if (panels !== 18 || shell.length !== 58 || moving.size !== 36 ||
      [...moving].some(i => fixed.has(i))) return null;
  const copy = new THREE.BufferGeometry(), ids = Array.from(ix.array);
  const pin = hand === 'left' ? x0 : x1, turn = hand === 'left' ? 1 : -1;
  for (const j of shell) for (const k of [2, 1, 0]) ids.push(rim.get(ix.getX(j + k)));
  copy.setIndex(ids);
  for (const [key, a] of Object.entries(g.attributes)) {
    const f = new THREE.BufferAttribute(new Float32Array((a.count + rim.size) * a.itemSize), a.itemSize);
    for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) f.setComponent(i, k, a.getComponent(i, k));
    // A quarter turn out, about the jamb opposite the grip. Retain the
    // original texture coordinates, rigid distances and face winding.
    if (key === 'position') for (const i of moving) f.setXYZ(i, pin, p.getY(i), z0 - Math.abs(p.getX(i) - pin));
    if (key === 'normal') for (const i of moving) f.setXYZ(i, -turn, 0, 0);
    for (const [i, j] of rim) for (let k = 0; k < a.itemSize; k++)
      f.setComponent(j, k, f.getComponent(i, k) * (key === 'normal' ? -1 : 1));
    copy.setAttribute(key, f);
  }
  copy.computeBoundingBox();
  copy.computeBoundingSphere();
  return { copy, shell, moving };
}

function lidFor(scene, rejoin) {
  let live = null;
  return (box, hand) => {
    if (live && (live.box !== box || live.hand !== hand)) {
      const { metal, original, copy } = live;
      if (metal.geometry === copy) { metal.geometry = original; rejoin(metal.parent); }
      copy.dispose();
      live = null;
    }
    if (!box || live) return !!live;
    const metal = scene.getObjectByName('antiq_metal');
    if (!metal?.isMesh || metal.parent?.name !== box.room) return;
    const original = metal.geometry, part = hinge(original, box, hand);
    if (!part) return;
    const { copy } = part;
    metal.geometry = copy;
    live = { box, hand, metal, original, copy };
    rejoin(metal.parent);
    return true;
  };
}

function progress(s, c) {
  const x = (s - c.turn / 2) / (c.face * c.gutter / c.flickers);
  if (x <= 0) return 0;
  if (x >= c.flickers) return 1;
  const n = Math.floor(x);
  return (n + Math.max(0, x - n - c.lit) / (1 - c.lit)) / c.flickers;
}

// Project the Statue's head clearance envelope, including its hinged chin,
// into the last pose of its flicker. See statue.expression and standins.lunge.
function lastHead(aim, yaw, face, c) {
  const t = c.face * c.gutter, w = c.weaveHeadset ?? c.weave;
  const sx = Math.sin(t * 7.3) * w, sy = Math.sin(t * 9.7) * w * 0.6;
  const sn = Math.sin(yaw), cs = Math.cos(yaw);
  const head = new THREE.Matrix4().makeRotationY(yaw + Math.PI)
    .multiply(new THREE.Matrix4().makeRotationX(-0.5 - 0.3))
    .multiply(new THREE.Matrix4().makeRotationZ(Math.sin(t * 40) * 0.06))
    .multiply(new THREE.Matrix4().makeRotationFromEuler(statueTilt(new THREE.Euler(),1)))
    .scale(new THREE.Vector3().setScalar(c.loom?.[0] ?? 1));
  head.setPosition(-sn * c.reach - cs * sx + Math.sin(t * 71) * 0.012,
    sy + Math.sin(t * 53) * 0.012, -cs * c.reach + sn * sx);
  return head.premultiply(new THREE.Matrix4().makeRotationY(-face)).premultiply(aim);
}

// Largest similar ellipsoid outside the eye clearance sphere. In head axes the
// contact point is x_i = e_i a_i / (a_i + t), with eye e and squared radii a.
// Solve |x-e| = gap from the clear side. Allow a few float32 ulps for the mesh.
function sizeLimit(world, aim, ball, distance) {
  const s = world.getMaxScaleOnAxis();
  if (!(s > 0) || Math.abs(world.determinant() / (s * s * s) - 1) > 1e-6) return 1;
  const eye = new THREE.Vector3().setFromMatrixPosition(aim).sub(new THREE.Vector3().setFromMatrixPosition(world));
  const gap = distance * (1 + 2 ** -20), d = eye.length();
  if (d <= gap || d >= gap + s * Math.max(...ball)) return 1;
  const e = ball.map((_, i) => eye.dot(new THREE.Vector3().setFromMatrixColumn(world, i)) / s);
  const a = ball.map(radius => (radius * s) ** 2);
  let lo = 0, hi = Math.max(...a) * gap / (d - gap);
  for (let j = 0; j < 32; j++) {
    const t = (lo + hi) / 2;
    let squared = 0;
    for (let i = 0; i < 3; i++) squared += (e[i] * t / (a[i] + t)) ** 2;
    if (squared < gap * gap) lo = t;
    else hi = t;
  }
  return Math.min(1, Math.sqrt(a.reduce((v, q, i) => v + q * (e[i] / (q + hi)) ** 2, 0)));
}

// Go from the inside of the case to the exact last pose on the final dark stroke.
// Ease the guide out for a player looking across or away from the opening.
function passage(rig, box, aim, k, c, finish) {
  if (!box || k <= 0 || k >= 1) return;
  const ease = THREE.MathUtils.smoothstep, pulse = 1 / c.flickers;
  const eye = new THREE.Vector3().setFromMatrixPosition(aim);
  const sight = new THREE.Vector3(0, 0, -1).transformDirection(aim);
  const inside = new THREE.Vector3((box.x0 + box.x1) / 2,
    Math.min(eye.y, box.h - c.reach), box.y1 - c.reach / 2);
  const along = inside.clone().sub(eye).dot(sight);
  const weight = ease(along, c.reach, c.reach + c.clear) * ease(k, 0, pulse);
  if (weight <= 0) return;
  const hold = 1 - pulse, travel = Math.min(k, hold);
  const centre = inside.lerp(eye.addScaledVector(sight, c.reach), travel * travel);
  if (finish) centre.lerp(new THREE.Vector3().setFromMatrixPosition(finish), (k - hold) / pulse);
  rig.root.position.addScaledVector(centre.sub(rig.head.getWorldPosition(new THREE.Vector3())), weight);
}

function catchFit() {
  let active = null;
  const previous = new THREE.Vector3();
  const clear = () => {
    if (active) active.scale.copy(previous);
    active = null;
  };
  const apply = (rig, box, aim, time, c, yaw, face) => {
    clear();
    const head = rig.head, shape = rig.shapes?.find(s => s.on === head && s.ball);
    if (!shape || shape.at.some(x => x !== 0) || !(c.clear > 0)) return 1;
    const k = progress(time, c), hold = 1 - 1 / c.flickers;
    const finish = k > hold && k < 1 ? lastHead(aim, yaw, face, c) : null;
    passage(rig, box, aim, k, c, finish);
    head.updateWorldMatrix(true, false);
    let scale = sizeLimit(head.matrixWorld, aim, shape.ball, c.clear);
    if (finish) {
      // The fit is a function of lunge progress, never elapsed frames.
      // Keep the live bound too, for a turn away from the opening.
      const target = sizeLimit(finish, aim, shape.ball, c.clear);
      scale = Math.min(scale, 1 + (target - 1) * THREE.MathUtils.smoothstep(k, hold, 1));
    }
    if (scale < 1) {
      previous.copy(head.scale);
      active = head;
      head.scale.multiplyScalar(scale);
    }
    return scale;
  };
  return { clear, apply };
}
