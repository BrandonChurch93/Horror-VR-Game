// The clips of `npm run sound:clips`: short nights written by hand to the table of src/game/SOUNDS.md, rendered offline
// through the real sound core, for Brandon to judge by ear what nobody here can. This file runs in the test browser's
// page (tools/sound-clips.mjs loads it from the dev server). Each clip is a list of rules steps, 4 a second.
import * as A from '/src/audio/offline.js';

const { MAP, RULES } = A, dt = RULES.dt, W = RULES.music;
const HALL = { x: 30, z: 21.5, yaw: 0 };                     // the middle of the Great Hall, looking north; east is to the right
const NAME = { statue: 'the Statue', lamp: 'the Lamplighter', listener: 'the Listener' };
const music = (list) => ({ what: 'music', near: list.filter((m) => m.far <= W).map((m) => ({ ...m, within: W })) });
const thing = (code, at = {}) => { const t = MAP.noise.find((q) => q.code === code); return { thing: code, kind: t.kind, name: t.name, x: t.x, z: t.y, ...at }; };
const steps = (seconds, fn) => Array.from({ length: Math.round(seconds / dt) }, (_, i) => fn(i * dt, i));      // one for each quarter second
const far = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
// the guard's heart, as src/game/session.js gives it: every step a creature is within the music's distance or a hunt is on
const heart = (list, hunted = false) => { const near = list.filter((m) => m.far <= W); return near.length || hunted ? [{ what: 'heartbeat', near: +near.reduce((m, q) => Math.max(m, 1 - q.far / W), 0).toFixed(2), hunted, hunter: hunted ? Math.min(...list.map((m) => m.far)) : null, hiding: false }] : []; };
// seconds from the step of a catch to the creature in the face, as the list's `catch hit` gives them
const hitAfter = (who) => { const k = RULES.stage.catch; return +(k.turn * 0.5 + k.face * (who === 'statue' ? k.gutter : k.lunge)).toFixed(3); };

// 1 to 3: a warning music alone, from the edge of its reach to the feet: 1 s of the hall, 12 s coming, 3 s there
const musicClip = (who) => ({
  name: `sound - ${NAME[who]}'s warning music from far to near - 16 s`,
  about: `the Great Hall's tone only for 1 s; then ${NAME[who]}'s music from ${W} m to 0 m over 12 s (no creature sound, so the music is judged alone); then 3 s at 0 m`,
  script: () => ({ listener: HALL, tail: 0, steps: steps(16, (t) => ({ sounds: [music(t < 1 ? [] : [{ who, far: Math.max(0, W * (1 - (t - 1) / 12)) }])] })) }),
});

// 4 to 6: a creature walking past at its patrol speed, west to east along the Great Hall, 3 m in front of the ear, with its
// music by distance. `stand`: [from, to] seconds in which a light is on the Statue (it stands, `still`).
const WEST = 18, EAST = 42;                                  // the walk stays inside the hall (its walls are at 17 and 43)
function passClip(who, stand = null) {
  const v = RULES[who].patrol, start = Math.max(WEST, HALL.x - 8 * v), walked = (t) => (stand ? Math.min(t, stand[0]) + Math.max(0, t - stand[1]) : t) * v;
  const xAt = (t) => { const u = (start - WEST + walked(t)) % (2 * (EAST - WEST)); return WEST + (u <= EAST - WEST ? u : 2 * (EAST - WEST) - u); };   // it turns back at the far wall
  let pass = 0; while (pass < 16 && xAt(pass) < HALL.x) pass += dt;
  const back = (EAST - start) / v + (stand ? stand[1] - stand[0] : 0);
  return {
    name: `sound - ${NAME[who]} passing - 16 s`,
    about: `${NAME[who]} patrols the Great Hall from left to right at ${v} m a second, 3 m in front of the ear, with its warning music by distance and the guard's heart as the game gives it; it is straight ahead at ${pass} s`
      + (stand ? `; a light is on it from ${stand[0]} s to ${stand[1]} s: it stands, and its ring is cut dead` : '') + (back < 16 ? `; it turns back at the far wall at ${back.toFixed(1)} s` : ''),
    script: () => ({ listener: HALL, tail: 0, steps: steps(16, (t) => {
      const at = { x: +xAt(t).toFixed(2), z: HALL.z - 3 }, d = +far(at, HALL).toFixed(2);
      return { sounds: [music([{ who, far: d }]), ...heart([{ who, far: d }]), { what: 'creature', who, mode: 'patrol', still: !!stand && t >= stand[0] && t < stand[1], ...at, far: d }] };
    }) }),
  };
}

// 7: steps, a hunt beginning behind the player (the sting), the music by distance, and the catch from out of view.
// The player walks east along the middle of the building (the Great Hall, the arch, antiquities) and never looks back.
function huntClip() {
  const S = RULES.statue, walk = RULES.player.walk, d0 = 13, huntAt = 2, reach = 0.9, total = 17;
  const list = []; let p = { x: 24, z: 21.5 }, s = { x: p.x - d0, z: 21.5 }, caught = -1;
  for (let i = 0; caught < 0; i++) {
    const t = i * dt, hunting = t >= huntAt;
    if (i) { p = { x: p.x + walk * dt, z: p.z }; s = { x: Math.min(p.x, s.x + (hunting ? S.chase : S.patrol) * dt), z: s.z }; }
    const d = +far(s, p).toFixed(2);
    const sounds = [music([{ who: 'statue', far: d }]), ...heart([{ who: 'statue', far: d }], hunting), ...(hunting ? [{ what: 'breath', how: 'fast' }] : []), { what: 'creature', who: 'statue', mode: hunting ? 'chase' : 'patrol', still: false, x: +s.x.toFixed(2), z: s.z, far: d }, { what: 'steps', pace: 'walk', x: +p.x.toFixed(2), z: p.z, wet: false }];
    if (t === huntAt) sounds.push({ what: 'sting', who: 'statue' }, { what: 'hunt starts', who: 'statue' });
    if (d <= reach) { sounds.push({ what: 'scream', who: 'statue' }, { what: 'catch hit', who: 'statue', after: hitAfter('statue') }); caught = t; }
    list.push({ sounds, listener: { ...p, yaw: -Math.PI / 2 } });
  }
  return {
    name: `sound - a hunt begins behind you and ends in a catch - ${total} s`,
    about: `the player walks east across the Great Hall and on through the arch into the antiquities gallery at ${walk} m a second and never looks back; the Statue is ${d0} m behind (it starts in the arms and armour gallery, beyond the arch), patrolling at ${S.patrol} m a second; at ${huntAt} s it starts to hunt (its sting) and comes at ${S.chase} m a second; its music grows as it closes, with the guard's heart and fast breath as the game gives them; it catches at ${caught} s (the scream: everything else stops; the catch hit ${hitAfter('statue')} s after it); then ${(total - list.length * dt).toFixed(2)} s with no step, as after a catch in the game`,
    script: () => ({ tail: total - list.length * dt, steps: list }),
  };
}

// 8: a shatter, and the Listener's answer
const shatterClip = () => ({
  name: 'sound - a shatter and the Listener\'s answer - 18 s',
  about: 'the player sneaks in the Great Hall; the Listener patrols 14 m off to the right, clicking slowly; at 3 s the table of specimen jars goes over 1 m from the feet; the Listener stands and listens for 1 s (no clicks), then comes for the spot (its sting, faster clicks, its music growing) while the player sneaks away to the left; from 13 s it searches where the jars fell',
  script: () => {
    const spot = { x: HALL.x + 1, z: HALL.z }, L = RULES.listener; let l = { x: HALL.x + 13, z: HALL.z - 5 }, p = { ...HALL };
    return { tail: 0, steps: steps(18, (t) => {
      const mode = t < 3.25 ? 'patrol' : t < 4.25 ? 'goto' : far(l, spot) > 1 ? 'goto' : 'search';
      const v = t < 3.25 ? L.patrol : t < 4.25 ? 0 : mode === 'goto' ? L.investigate : 0;
      if (t < 3.25) l = { x: l.x, z: l.z + v * dt * (t < 1.5 ? 1 : -1) };
      else if (v) { const d0 = far(l, spot), m = Math.min(v * dt, d0); l = { x: l.x + (spot.x - l.x) / d0 * m, z: l.z + (spot.z - l.z) / d0 * m }; }
      else if (mode === 'search' && Math.round(t * 4) % 6 === 0) l = { x: l.x + 0.4, z: l.z + 0.3 * (Math.round(t) % 2 ? 1 : -1) };     // a few steps, then it listens again
      if (t >= 3.5) p = { x: Math.max(HALL.x - 9, p.x - 0.9 * dt), z: p.z };
      const d = far(l, p), sounds = [music([{ who: 'listener', far: d }]), ...heart([{ who: 'listener', far: d }]), { what: 'creature', who: 'listener', mode, still: false, ...l, far: d }];
      if (t < 2.5 || t >= 3.5) sounds.push({ what: 'steps', pace: 'sneak', ...p, wet: false });
      if (t === 3) sounds.push({ what: 'knocked', ...thing('N20', spot) });
      if (t === 4.25) sounds.push({ what: 'sting', who: 'listener' }, { what: 'hunt starts', who: 'listener' });
      return { sounds, listener: { ...p, yaw: 0 } };
    }) };
  },
});

// 9: the kit's six sounds that the list names from `night-05` on, in the order a night would bring them: the hour, the heart
// as a creature nears, cloth, breath fast and then held, and the catch with its hit. A demonstration, not a night: the
// fields are the list's own, their values are set here.
const kitClip = () => ({
  name: 'sound - the hour chime, the heart, breath and cloth, and a catch with its hit - 18 s',
  about: 'standing in the Great Hall: the hour chime at 1 s; from 3 s the Lamplighter\'s music from ' + W + ' m to 1 m over 10 s (no creature sound), and the heartbeat with `near` from 0 to 1 over the same 10 s, `hunted` from 8 s; cloth (`crouch`) at 6 s; breath `fast` from 8 s; at 11.5 s cloth (`hide`) and breath `held`; at 13 s the scream and the catch hit, asked 0.4 s into the step (everything else stops); then silence',
  script: () => {
    const list = steps(13.25, (t) => {
      const u = Math.min(1, Math.max(0, (t - 3) / 10)), d = +(W - (W - 1) * u).toFixed(2), sounds = [music(t < 3 ? [] : [{ who: 'lamp', far: d }])];
      if (t === 1) sounds.push({ what: 'hour', hour: 1 });
      if (t >= 3 && t < 13) sounds.push({ what: 'heartbeat', near: +u.toFixed(3), hunted: t >= 8, hunter: t >= 8 ? d : null, hiding: t >= 11.5 });
      if (t === 6) sounds.push({ what: 'cloth', why: 'crouch' });
      if (t === 11.5) sounds.push({ what: 'cloth', why: 'hide' });
      if (t >= 8 && t < 13) sounds.push({ what: 'breath', how: t < 11.5 ? 'fast' : 'held' });
      if (t === 13) sounds.push({ what: 'scream', who: 'lamp' }, { what: 'catch hit', who: 'lamp', after: 0.4 });
      return { sounds };
    });
    return { listener: HALL, tail: 18 - list.length * dt, steps: list };
  },
});

// 10: the title's music, which is made and switched off (N.title.on): 12 s of it, then let go
const titleClip = () => ({
  name: 'sound - the title music, ready and switched off in the game - 16 s',
  about: 'the title\'s music alone (no room tone) for 12 s, then let go; it is not heard in the game until `N.title.on` in `src/audio/numbers.js` is true',
  script: () => ({ listener: HALL, beds: false, tail: 4, steps: steps(12, () => ({ sounds: [{ what: 'title' }] })) }),
});

// 11: one question for the ear: the same fault alarm from the next room but one, with the doors on the way open, with one
// fire door shut, and with two, one after the other. While the fire panel faults (J10) the corridor's eight fire doors
// are shut (`doors.shut` in the state), so every fault off the corridor is heard through them.
// The ear and the alarm stand where the check's door line has them (tools/sound-cases.js, part `placing`), so that the
// levels of this clip are the ones that line gives.
const doorsClip = () => {
  const here = { x: 30, z: 15, yaw: 0 }, there = { x: 36, z: 8 }, each = 5, gap = 1;       // the ear in the Great Hall, 2 m inside its door to the corridor, facing it; the climate alarm in the workshop
  const parts = [['both doors on the way open', []], ['the workshop\'s fire door (D3) shut', ['D3']], ['the workshop\'s and the hall\'s fire doors (D3, D11) shut', ['D3', 'D11']]];
  return {
    name: 'sound - one fault alarm heard with the doors open, through one shut fire door and through two - 17 s',
    about: `the ear stands in the Great Hall, 2 m inside its door to the corridor and facing it, with the hall's room tone; the climate alarm (the sound of fault J3) sounds in the workshop, ${Math.hypot(there.x - here.x, there.z - here.z).toFixed(1)} m off in a straight line, round through two doorways and the corridor; `
      + parts.map(([words], i) => `from ${i * (each + gap)} s to ${i * (each + gap) + each} s with ${words}`).join('; ') + `; ${gap} s without the alarm between them. Nothing else sounds`,
    script: () => ({ listener: here, tail: 0, steps: steps(3 * each + 2 * gap, (t) => { const k = Math.floor(t / (each + gap)), on = t - k * (each + gap) < each; return { sounds: on ? [{ what: 'fault', job: 'J3', ...there }] : [], state: { doors: { shut: parts[k][1] } } }; }) }),
    parts: parts.map(([words], i) => ({ words, from: i * (each + gap) + 1, to: i * (each + gap) + 4 })),       // measured from 1 s to 4 s of each part, as the check's line measures it
  };
};

// 12 and 13: one question for the ear: do the guard's own heart and fast breath stand in the way of the Listener's clicks?
// In a hunt the game gives the heart and the fast breath in every step (src/game/session.js); the entries here have its fields.
const body = (d) => [{ what: 'heartbeat', near: +Math.max(0, 1 - d / W).toFixed(2), hunted: true, hunter: d, hiding: false }, { what: 'breath', how: 'fast' }];
// 12: apart and together. The Listener hunts to and fro 3 m in front of the ear, at the speed of a hunt for a quiet noise.
const bodyClip = () => {
  const v = RULES.listener.investigate, each = 4, at = (i) => { const u = i % 8; return { x: +(HALL.x + ((u < 4 ? u : 8 - u) - 2) * v * dt).toFixed(2), z: HALL.z - 3 }; };
  return {
    name: 'sound - the Listener\'s clicks with the heart and fast breath, apart and together - 16 s',
    about: `standing in the Great Hall with its room tone; the Listener hunts to and fro 3 m in front of the ear at ${v} m a second. From 0 s to ${each} s its clicks alone; from ${each} s to ${2 * each} s the guard's heart and fast breath alone, as the game gives them in a hunt; `
      + `from ${2 * each} s to ${3 * each} s the three together without the warning music (the game gives this only beyond the ${W} m of the music); from ${3 * each} s to ${4 * each} s the three with the Listener's warning music, as the game gives them at 3 m`,
    script: () => ({ listener: HALL, tail: 0, steps: steps(4 * each, (t, i) => {
      const k = Math.floor(t / each), l = at(i), d = +far(l, HALL).toFixed(2);
      return { sounds: [music(k === 3 ? [{ who: 'listener', far: d }] : []), ...(k >= 1 ? body(d) : []), ...(k !== 1 ? [{ what: 'creature', who: 'listener', mode: 'hunt', still: false, ...l, far: d }] : [])] };
    }) }),
  };
};
// 13: as a hunt gives it. The ear stands at the east end of the service corridor and looks down it; the Listener comes for a
// quiet noise from 30 m off, and from 3 m it searches there.
const farClip = () => {
  const L = RULES.listener, ear = { x: 58, z: 11.5, yaw: Math.PI / 2 }, d0 = 30, stop = 3, reach = (d0 - W) / L.investigate, there = (d0 - stop) / L.investigate;
  return {
    name: 'sound - the Listener hunting from beyond its music, with the heart and fast breath - 16 s',
    about: `the ear stands at the east end of the service corridor and looks down it; the Listener comes straight down the corridor in a hunt for a quiet noise, from ${d0} m off at ${L.investigate} m a second, with the guard's heart and fast breath as the game gives them from the first step; `
      + `its warning music starts when it is within ${W} m, at ${reach.toFixed(1)} s (from then the heart and breath make room for the music); at ${there.toFixed(1)} s it is ${stop} m off and searches there (a few steps, then it listens)`,
    script: () => ({ listener: ear, tail: 0, steps: steps(16, (t, i) => {
      const going = d0 - L.investigate * t > stop, d = +(going ? d0 - L.investigate * t : stop + (i % 6 < 2 ? 0.3 : 0)).toFixed(2);
      return { sounds: [music([{ who: 'listener', far: d }]), ...body(d), { what: 'creature', who: 'listener', mode: going ? 'hunt' : 'search', still: false, x: +(ear.x - d).toFixed(2), z: ear.z, far: d }] };
    }) }),
  };
};

export const CLIPS = [
  musicClip('statue'), musicClip('lamp'), musicClip('listener'),
  passClip('statue', [7, 9]), passClip('lamp'), passClip('listener'),
  huntClip(), shatterClip(),
  kitClip(), titleClip(),
  doorsClip(),
  bodyClip(), farClip(),
];

// renders clip `i`: a 16-bit WAV of the mix in base64, and what was measured of it
export async function clip(i) {
  const c = CLIPS[i], r = await A.render(c.script()), dB = (v) => +A.toDb(v).toFixed(1);
  const level = (stem) => ({ level: dB(A.rms(r, stem)), peak: dB(A.peak(r, stem)) });
  const seconds = []; for (let t = 0; t + 1 <= r.seconds; t++) seconds.push(dB(A.rms(r, 'mix', t, t + 1)));
  // a clip in parts: each part's level as it is in the clip, and of what its sounds add to it (the clip, less the same
  // steps with no sound in their lists: the way the check measures a sound, tools/sound-cases.js)
  const script = c.parts ? c.script() : null, without = script ? await A.render({ ...script, steps: script.steps.map((q) => ({ ...q, sounds: [] })) }) : null, only = script ? A.minus(r, without) : null;
  const parts = (c.parts ?? []).map((q) => ({ ...q, mix: dB(A.rms(r, 'mix', q.from, q.to)), tone: dB(A.rms(without, 'mix', q.from, q.to)), alone: dB(A.rms(only, 'mix', q.from, q.to)) }));
  return { name: c.name, about: c.about, parts, seconds: r.seconds, mix: level('mix'), music: level('music'), effects: level('effects'), creatures: level('creatures'), left: dB(A.rms(r, 'mix', 0, r.seconds, 0)), right: dB(A.rms(r, 'mix', 0, r.seconds, 1)),
    eachSecond: seconds, hash: (await A.hash(r)).slice(0, 16), facts: { dropped: r.facts.dropped, missing: r.facts.missing, unknown: r.facts.unknown }, wav: A.wav(r, 'mix') };
}
