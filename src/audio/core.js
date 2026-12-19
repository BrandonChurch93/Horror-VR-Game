// The sound core: give it the list of sounds of each rules step and where the ear is, and it plays them. It knows the
// list's names (src/game/SOUNDS.md) and the map, and nothing else of the game: no rule is read to decide anything, no
// pixel is touched. The same core plays live (index.js) and renders offline (offline.js); every time is a context time.
import { makeBank } from './bank.js';
import { makePlaces } from './place.js';
import { makeEngine } from './engine.js';
import { PLAY, standing } from './table.js';
import { N } from './numbers.js';

// ctx: an AudioContext or an OfflineAudioContext. map: data/map.json. rules: config/rules.json.
// level: 0 to 1, on top of the one master level. stems: eight channels out (see engine.js). beds: room tone on or off.
export function makeSound(ctx, { map, rules, level = 1, stems = false, beds = true, bank = makeBank() } = {}) {
  const places = makePlaces(map, N);
  const e = makeEngine(ctx, { bank, places, N, level, stems });
  const dt = rules.dt;
  const lobby = places.byId.lobby, south = lobby ? lobby.rects.reduce((a, b) => (b[3] > a[3] ? b : a)) : [0, 0, 0, 0];
  const lures = map.noise.filter((n) => n.kind === 'lure');
  const c = {
    e, places, rules, map, dt, beds, n: -1, when: 0, ear: { x: map.start?.x ?? 0, z: map.start?.y ?? 0, yaw: 0 }, lit: new Set(), nearest: null, over: false,
    playing: {}, mem: { creature: {}, feet: { acc: 1, n: -9, foot: 1 }, hand: null, lure: null, duck: 1, clear: {} },
    frontDoors: { x: (south[0] + south[2]) / 2, z: south[3] },           // the middle of the lobby's south wall
    fireDoor: (d) => d.kind === 'door' && d.corridor,
    // a room's switch: the one nearest the ear (the corridor has three)
    switchOf(room) {
      let best = null, bd = 1e9;
      for (const s of map.switches) if (s.room === room) { const d = Math.hypot(s.x - c.ear.x, s.y - c.ear.z); if (d < bd) { bd = d; best = s; } }
      if (best) return { x: best.x, z: best.y };
      const r = places.byId[room]; return r ? { x: r.x, z: r.z } : 'self';
    },
    likeKind: (kind) => (map.noise.find((n) => n.kind === kind && bank.has(`knock.${n.code}`)) ?? map.noise[0]).code,
    lureAt(x, z) { let best = lures[0], bd = 1e9; for (const l of lures) { const d = Math.hypot(l.x - x, l.y - z); if (d < bd) { bd = d; best = l; } } return best?.code; },
    hideKind: (spot) => map.hides.find((h) => h.code === spot)?.kind ?? 'shut',
  };
  const unknown = new Set();

  // One rules step. sounds: the list. n: the step's number in its night. when: the context time the step starts at.
  // listener: { x, z, yaw } (map metres; yaw 0 looks along -z, left is positive). state: see table.js, `standing`.
  function step(sounds, { n = c.n + 1, when = ctx.currentTime, listener, state } = {}) {
    if (n <= c.n || c.over) newNight(when);
    c.n = n; c.when = when; c.nearest = null; c.playing = {}; c.sounds = sounds;       // the step's whole list: an entry may ask what else the step holds
    if (listener) hear(listener, when);
    // the creatures first: a creature's voice in the same step comes from where its entry puts it
    for (const s of sounds) if (s.what === 'creature') PLAY.creature(c, s);
    for (const s of sounds) {
      if (s.what === 'creature') continue;
      const fn = PLAY[s.what];
      if (fn) fn(c, s); else unknown.add(s.what);
    }
    if (!c.over) { standing(c, state); e.sweep(when); }          // whatever this step did not ask for again, stops here
  }
  function newNight(when) {
    e.end(when);
    if (c.mem.hushed) { e.setBus('music', 1, when, 0.01); e.setBus('effects', 1, when, 0.01); }
    c.mem = { creature: {}, feet: { acc: 1, n: -9, foot: 1 }, hand: null, lure: null, duck: c.mem.duck, clear: c.mem.clear };
    c.lit.clear(); c.over = false; c.n = -1;
  }
  // where the ear is, between steps too (live: 60 times a second)
  function hear(l, when = ctx.currentTime, tau) {
    c.ear = { x: l.x, z: l.z, yaw: l.yaw ?? 0 };
    e.listener(c.ear, when, tau);
  }
  // the game has left the night, or the page is hidden: every loop is let go (index.js says when; never the clock on the wall)
  function end(when = ctx.currentTime, release) { e.end(when, release); c.n = -1; c.over = true; }

  // the title's music, where no night is running and so no step can ask for it (index.js says when, from the game's
  // phase); a night's first step lets it go like any other loop
  function title(on, when = ctx.currentTime) {
    if (on) e.loop('title', 'music.title', { bus: 'music', when, attack: N.title.attack, release: N.title.release });
    else e.drop('title', when, N.title.release);
  }

  return {
    ctx, step, listener: hear, end, title, bank, places, dt,
    // live only: echo nodes made ahead of the steps that need them (engine.js, `warm`)
    warm: (each, most) => e.warm(each, most),
    setLevel: (v, when = ctx.currentTime) => e.setMaster(v, when),
    facts: () => ({ ...e.facts(), step: c.n, unknown: [...unknown], ear: c.ear }),
  };
}
