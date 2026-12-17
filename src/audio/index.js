// The one way in: attachSound(game). It listens to the game through game.onSounds and plays each step's list on the
// sound core. The context is made on the player's first key or click (browsers refuse sound before that); in capture
// mode, and with ?sound=0, nothing is made at all. Sound reads the list and the state: it changes no pixel and no rule.
import MAP from '../../data/map.json';
import RULES from '../../config/rules.json';
import { makeSound } from './core.js';
import { makeBank } from './bank.js';
import { KEPT } from './kept.js';
import { N } from './numbers.js';

// game: anything with onSounds(fn), fn(sounds, told, session) after every rules step (src/game/SOUNDS.md).
// Returns { on, ready, facts(), level(v), rest(on), stop() }; the same thing is window.__sound, for tests and for the VR code.
// stop() ends the sound for good, once: a second stop(), and a rest(), a key, a click, a step of the game or a page shown
// again after it, do nothing at all (the sound's clock is closed, and a closed clock refuses to be stopped or started).
// In facts(): `stopped` says that stop() was called; from that moment ready() is false, whatever the clock still says.
// In facts(): `context` is always the clock's own state as the browser gives it ("running" for as long as it runs, also
// after a stop whose close is slow or was refused); `clockClose` is the close that stop() asked: "none", "asked",
// "closed" or "refused"; `clockRefusals` counts, for `resume`, `suspend` and `close`, how often the clock refused what
// it was asked (a refused promise, or a throw at once). A refusal is counted and nothing more: it is never an error of
// the page, its words are not kept, and nothing is asked again because of it. (`refused` is another thing: kept files.)
// In facts(): `takes` lists the cues that play a kept take (a .wav of src/audio/kept/) in place of their stand-in, `takesRead`
// says that every such file has been read, `refused` names the files that could not be taken, and why.
// In facts(): `lateSteps` counts the steps whose work ended after the time they were played at, `echoes` the echo nodes made
// and to spare, `warming` says that some are still being made ahead.
// In facts(): `earSteps` counts the ear's moves made by a step of the game, `earMoves` those made between steps by a
// picture or the timer (60 a second where the page is free; one a picture where drawing takes all its time).
export function attachSound(game, { params = new URLSearchParams(globalThis.location?.search ?? ''), target = globalThis.window } = {}) {
  const off = (why) => ({ on: false, why, ready: () => false, facts: () => ({ on: false, why }), level() {}, rest() {}, stop() {} });
  if (params.get('sound') === '0') return off('?sound=0');
  if (params.get('mode') === 'capture') return off('capture mode');                 // film frames are silent; the film's mix is rendered offline
  const AC = target?.AudioContext ?? target?.webkitAudioContext;
  if (!game?.onSounds || !AC) return off(!AC ? 'this browser has no Web Audio' : 'no game to listen to');

  const asked = Number(params.get('level'));
  let level = params.has('level') && Number.isFinite(asked) ? Math.min(1, Math.max(0, asked)) : 1;
  const bank = makeBank();
  let made = false; bank.inWorker(target.Worker).then(() => { made = true; });      // the stand-ins are made in code while the title is up, off the page's thread
  let read = false; bank.load(KEPT).then(() => { read = true; });                   // and the kept takes, where there are any, are read: no file, nothing read
  let ctx = null, sound = null, session = null, steps = 0, raf = 0, timer = 0, stopped = false;
  let head = -1;            // the context time the last step was played at
  let late = 0;             // steps whose work was still going on when their time came (what they started came late by that much)
  let warming = true;       // echo nodes are still being made ahead, one a turn of the timer
  let held = false;         // loops may be sounding: steps have been played since they were last let go
  let pictures = 0;         // pictures drawn since the last step
  let ticked = -1, moves = 0;   // `moves`: how often a picture or the timer moved the ear
  let stepMoves = 0;            // how often a step of the game moved it (it does at every step, with or without a picture between)
  const let_ = { state: 0, pictures: 0, hidden: 0, rest: 0 };   // how often the loops were let go, and why
  let titled = false;       // the title's music was asked for (N.title.on)
  let screen;               // what the game shows, where it says so: 'title', 'night', 'caught' or 'dawn' (game.onScreen)
  if (typeof game.onScreen === 'function') game.onScreen((s) => { screen = s; });
  let resting = false;      // rest(true) was called: the game has stopped in a way its state does not say (a headset taken off)
  const lead = N.live.lead;
  // The sound's clock is stopped, started and closed here only. A closed clock is left alone. A refusal is taken here,
  // so that it is never an error of the page, and counted by what was asked (facts().clockRefusals): nobody is told
  // more than the count, and nothing is asked again.
  const refusals = { resume: 0, suspend: 0, close: 0 };
  let closing = 'none';     // the close asked by stop(): 'none', 'asked', 'closed' when the clock said so, 'refused'
  function ask(op) {
    const no = () => { refusals[op]++; if (op === 'close') closing = 'refused'; };
    try { const p = ctx[op](); if (p?.then) p.then(op === 'close' ? () => { closing = 'closed'; } : undefined, no); } catch { no(); }
  }
  const sleep = () => { if (ctx.state !== 'closed') ask('suspend'); };
  const wake = () => { if (ctx.state !== 'closed') ask('resume'); };
  const phaseOf = () => game.phase;                              // 'title', 'night', 'caught', 'dawn' (src/game/game.js); undefined if the game does not say

  function start() {
    if (stopped) return;
    if (!ctx) {
      // at the rate the stand-ins are made at, where the browser allows it (the engine copes where it does not)
      try { ctx = new AC({ latencyHint: 'interactive', sampleRate: bank.rate }); } catch { ctx = new AC({ latencyHint: 'interactive' }); }
      sound = makeSound(ctx, { map: MAP, rules: RULES, level, bank });
      sound.warm(1);                                // the first echo node of each kind is made here, before any step can come: no step waits for one
      raf = target.requestAnimationFrame(frame);
      timer = target.setInterval(() => { tick(false); if (warming) warming = sound.warm(N.live.echoes, 1) > 0; }, 1000 / N.live.follow);      // in a headset the page's own pictures may stop: the ear is followed all the same
    }
    if (ctx.state === 'suspended' && !target.document?.hidden && !resting) wake();
  }
  const gestures = ['pointerdown', 'keydown', 'touchend'];
  for (const g of gestures) target.addEventListener(g, start, { capture: true, passive: true });
  const hidden = () => { if (stopped || !ctx) return; if (target.document.hidden) { if (held) letGo('hidden', 0.05); sleep(); } else if (!resting) wake(); };
  target.document?.addEventListener('visibilitychange', hidden);

  // the state the list leaves out: the two things in the hand, the lit rooms, the standing effects of faults
  // (game.state() is the rules state for tests, window.__game.night(); it is read here and never written)
  function stateOf() {
    const n = typeof game.state === 'function' ? game.state() : null;
    return n && n.player ? { player: n.player, lit: n.lit, effects: n.effects, doors: n.doors, phase: n.phase } : undefined;
  }
  const earOf = (s) => { const b = s?.body?.state ?? game.body?.state; return b && Number.isFinite(b.x) && Number.isFinite(b.z) ? { x: b.x, z: b.z, yaw: b.yaw ?? 0 } : null; };

  // A step of the game. A late picture brings its steps in a bunch (at most a second of the game, four steps): each is
  // played a step after the one before, as the game went, and never on top of it. A step that comes in its own time
  // is played at once.
  game.onSounds((sounds, told, sess) => {
    session = sess ?? session;
    if (stopped || !sound || ctx.state !== 'running') return;
    const now = ctx.currentTime + lead, next = head + sound.dt;
    head = next - now > sound.dt / 2 ? Math.min(next, now + N.live.behind) : now;
    pictures = 0; held = true;
    // the ear is moved by the step itself, to where the body was at that step: a page that draws so slowly that
    // neither a picture nor the timer comes between its steps still turns the ear four times a second, a step apart
    const ear = earOf(session); if (ear) stepMoves++;
    sound.step(sounds ?? [], { n: ++steps, when: head, listener: ear ?? undefined, state: stateOf() });
    if (ctx.currentTime > head) late++;
  });

  // The loops are let go by the game, never by the clock on the wall: a late picture lets nothing go. They go when a
  // step comes without them (the core), when the game leaves the night (its `phase`), when the page is hidden, and
  // when the page has drawn N.live.pictures pictures without one step of the game (a game that draws and does not step
  // has stopped: at one step in 15 pictures as shipped, that is never a late picture).
  function letGo(why, release = N.live.release) { sound.end(Math.max(ctx.currentTime, head), release); held = false; titled = false; pictures = 0; let_[why]++; }
  // As often as the page allows: the ear follows the head, and the game's state is read
  function tick(picture) {
    if (stopped || !sound || ctx.state !== 'running') return;
    const now = ctx.currentTime, ph = phaseOf();
    if (held && ph !== undefined && ph !== 'night') letGo('state');
    else if (held && picture && ++pictures > N.live.pictures) letGo('pictures');
    // the title's music, while the game shows its title (off as shipped: N.title.on)
    const title = N.title.on && (screen ?? ph) === 'title';
    if (title !== titled) { sound.title(title, Math.max(now + lead, head)); titled = title; }
    if (now - ticked < 0.5 / N.live.follow) return;              // the picture and the timer both come here: once is enough
    ticked = now;
    const ear = earOf(session);
    if (ear && head >= 0) { sound.listener(ear, Math.max(now + lead, head)); moves++; }
  }
  function frame() {
    if (stopped) return;
    raf = target.requestAnimationFrame(frame);
    tick(true);
  }

  return target.__sound = {
    on: true,
    ready: () => !stopped && !!sound && ctx.state === 'running',
    facts: () => ({ on: true, context: ctx ? ctx.state : 'not started', rate: ctx?.sampleRate ?? null, made, cues: bank.count(), takes: bank.kept(), takesRead: read, refused: bank.refused(), steps, stopped, clockClose: closing, clockRefusals: { ...refusals }, level, phase: phaseOf() ?? null, ahead: ctx && head >= 0 ? Math.max(0, head - ctx.currentTime) : 0, lateSteps: late, warming: !!sound && warming, letGo: { ...let_ }, earMoves: moves, earSteps: stepMoves, ...(sound ? sound.facts() : {}) }),
    level(v) { level = Math.min(1, Math.max(0, v)); if (sound) sound.setLevel(level); },
    // For whoever knows the game has stopped when its state does not say so (the VR code, when the headset is taken
    // off): rest(true) lets every loop go and stops the sound's clock; rest(false) starts it again.
    rest(on) {
      if (stopped) return;                                       // after stop() there is nothing to rest or to wake
      resting = !!on;
      if (!ctx) return;
      if (resting) { if (held) letGo('rest', 0.05); sleep(); } else if (!target.document?.hidden) wake();
    },
    // Once, and for good: before the first key or click too (then no clock is ever made), and a second call does nothing.
    stop() {
      if (stopped) return;
      stopped = true; target.cancelAnimationFrame(raf); target.clearInterval(timer);
      for (const g of gestures) target.removeEventListener(g, start, { capture: true });
      target.document?.removeEventListener('visibilitychange', hidden);
      if (ctx && ctx.state !== 'closed') { sound.end(ctx.currentTime, 0.05); closing = 'asked'; ask('close'); }
    },
  };
}
