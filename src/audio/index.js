// The one way in: attachSound(game). It listens to the game through game.onSounds and plays each step's list on the
// sound core. The context is made on the player's first key or click (browsers refuse sound before that); in capture
// mode, and with ?sound=0, nothing is made at all. Sound reads the list and the state: it changes no pixel and no rule.
import MAP from '../../data/map.json';
import RULES from '../../config/rules.json';
import { makeSound } from './core.js';
import { makeBank } from './bank.js';
import { N } from './numbers.js';

// game: anything with onSounds(fn), fn(sounds, told, session) after every rules step (src/game/SOUNDS.md).
// Returns { on, ready, facts(), level(v), stop() }; the same thing is window.__sound, for tests.
export function attachSound(game, { params = new URLSearchParams(globalThis.location?.search ?? ''), target = globalThis.window } = {}) {
  const off = (why) => ({ on: false, why, ready: () => false, facts: () => ({ on: false, why }), level() {}, stop() {} });
  if (params.get('sound') === '0') return off('?sound=0');
  if (params.get('mode') === 'capture') return off('capture mode');                 // film frames are silent; the film's mix is rendered offline
  const AC = target?.AudioContext ?? target?.webkitAudioContext;
  if (!game?.onSounds || !AC) return off(!AC ? 'this browser has no Web Audio' : 'no game to listen to');

  const asked = Number(params.get('level'));
  let level = params.has('level') && Number.isFinite(asked) ? Math.min(1, Math.max(0, asked)) : 1;
  const bank = makeBank();
  let made = false; bank.inWorker(target.Worker).then(() => { made = true; });      // the stand-ins are made in code while the title is up, off the page's thread
  let ctx = null, sound = null, session = null, last = -1, steps = 0, raf = 0, stopped = false;
  const lead = N.live.lead;

  function start() {
    if (stopped) return;
    if (!ctx) {
      // at the rate the stand-ins are made at, where the browser allows it (the engine copes where it does not)
      try { ctx = new AC({ latencyHint: 'interactive', sampleRate: bank.rate }); } catch { ctx = new AC({ latencyHint: 'interactive' }); }
      sound = makeSound(ctx, { map: MAP, rules: RULES, level, bank });
      raf = target.requestAnimationFrame(frame);
    }
    if (ctx.state === 'suspended' && !target.document?.hidden) ctx.resume();
  }
  const gestures = ['pointerdown', 'keydown', 'touchend'];
  for (const g of gestures) target.addEventListener(g, start, { capture: true, passive: true });
  const hidden = () => { if (!ctx) return; if (target.document.hidden) { sound.end(ctx.currentTime, 0.05); ctx.suspend(); } else ctx.resume(); };
  target.document?.addEventListener('visibilitychange', hidden);

  // the state the list leaves out: the two things in the hand, the lit rooms, the standing effects of faults
  // (game.state() is the rules state for tests, window.__game.night(); it is read here and never written)
  function stateOf() {
    const n = typeof game.state === 'function' ? game.state() : null;
    return n && n.player ? { player: n.player, lit: n.lit, effects: n.effects, phase: n.phase } : undefined;
  }
  const earOf = (s) => { const b = s?.body?.state; return b && Number.isFinite(b.x) && Number.isFinite(b.z) ? { x: b.x, z: b.z, yaw: b.yaw ?? 0 } : null; };

  game.onSounds((sounds, told, sess) => {
    session = sess ?? session;
    if (!sound || ctx.state !== 'running') return;
    const ear = earOf(session);
    sound.step(sounds ?? [], { n: ++steps, when: ctx.currentTime + lead, listener: ear ?? undefined, state: stateOf() });
    last = ctx.currentTime;
  });

  // 60 times a second: the ear follows the head; and if the steps have stopped (a pause, a night over), the loops are let go
  function frame() {
    if (stopped) return;
    raf = target.requestAnimationFrame(frame);
    if (!sound || ctx.state !== 'running') return;
    const ear = earOf(session);
    if (ear && last >= 0) sound.listener(ear, ctx.currentTime + lead);
    if (last >= 0 && ctx.currentTime - last > N.live.quiet) { sound.end(ctx.currentTime, N.live.release); last = -1; }
  }

  return target.__sound = {
    on: true,
    ready: () => !!sound && ctx.state === 'running',
    facts: () => ({ on: true, context: ctx ? ctx.state : 'not started', rate: ctx?.sampleRate ?? null, made, cues: bank.count(), steps, level, ...(sound ? sound.facts() : {}) }),
    level(v) { level = Math.min(1, Math.max(0, v)); if (sound) sound.setLevel(level); },
    stop() {
      stopped = true; target.cancelAnimationFrame(raf);
      for (const g of gestures) target.removeEventListener(g, start, { capture: true });
      target.document?.removeEventListener('visibilitychange', hidden);
      if (ctx) { sound.end(ctx.currentTime, 0.05); ctx.close(); }
    },
  };
}
