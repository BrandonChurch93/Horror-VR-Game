// The probe (?mode=probe): the same fixed walk on every device, a fixed number of pictures, and the result in large
// plain words that can be read off a headset or a monitor and typed into a message. It is the only way the build has
// to learn what a Quest 3 or a gaming PC really does: nobody on the build has one, and frame times from a machine
// that draws in software say nothing about them.
//
// The walk (config/measure.json, `probe`): a line of points on the floor plan, walked at an even pace looking where
// it goes, flashlight on, twice round: the first lap finds whatever is still built in the middle of a walk (after the
// loading step there should be nothing), the second lap is the steady cost.
// The place at picture n depends on n alone, so every device draws the same pictures; only the times differ.
// The times are the ones the browser (or a headset) hands to each picture: no clock is read here.
// Holding the pace is not started while the probe runs, so the size drawn is the size named.
//
// What the words say and do not say (R465):
//   TARGET pace    the setting's own aim (config/showcase.json, targetFps). It is not measured and says nothing of the device.
//   MEASURED       on each lap: how many pictures a second the device really handed out, the count of the lap's
//                  intervals between pictures divided by the time they took together (not one over the rounded middle
//                  time). A dash where there is no usable time: nothing is guessed. A first time of 0 is a time.
//   BUDGET         says which it is: COUNTED where the counts given were a headset's whole frame of two eyes,
//                  ESTIMATED from one flat view where one view was drawn and counted twice (the shadow maps once).
//
// makeProbe is the walk and its sums with nothing of the page in them, so that a headset's code can drive the same
// walk: stand the head at view(n), draw, call took(ms, triangles, calls) with the time the headset gives that frame,
// and when `done` is true show `text` on a panel. runProbe is the flat page's way of doing that.

function lengths(walk) {
  const at = [0];
  for (let i = 1; i < walk.length; i++) at.push(at[i - 1] + Math.hypot(walk[i][0] - walk[i - 1][0], walk[i][1] - walk[i - 1][1]));
  return at;
}

// where the walker stands and looks at picture n of a lap of `frames` pictures
export function probeView(cfg, n, frames = cfg.frames) {
  const at = lengths(cfg.walk), total = at[at.length - 1], d = ((n % frames) / frames) * total;
  let i = 1; while (i < at.length - 1 && at[i] < d) i++;
  const a = cfg.walk[i - 1], b = cfg.walk[i], f = (d - at[i - 1]) / Math.max(at[i] - at[i - 1], 1e-6);
  const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f;
  // looks at a point `ahead` metres further along the walk, so it turns through a corner instead of snapping
  const e = (d + cfg.ahead) % total; let j = 1; while (j < at.length - 1 && at[j] < e) j++;
  const c = cfg.walk[j - 1], g = cfg.walk[j], h = (e - at[j - 1]) / Math.max(at[j] - at[j - 1], 1e-6);
  const lx = c[0] + (g[0] - c[0]) * h, lz = c[1] + (g[1] - c[1]) * h;
  return { t: n / 60, pos: [x, cfg.eye, z], yaw: Math.atan2(-(lx - x), -(lz - z)), pitch: 0, fov: cfg.fov, torch: { on: true, yaw: 0, pitch: 0 }, flags: undefined };
}

const q = (s, p) => s[Math.floor(p * (s.length - 1))];
const num = (n) => Math.round(n).toLocaleString('en-US');
const ms1 = (v) => (v === null ? '-' : `${v} ms`);
function lap(times, counts, goal, cfg) {
  const s = [...times].sort((a, b) => a - b), some = s.length > 0, mid = some ? q(s, 0.5) : null;
  // the measured rate: the intervals inside this lap, counted, over the time they took together (ms); null if there is none
  const took = times.reduce((a, t) => a + t, 0), fps = some && took > 0 && Number.isFinite(took) ? times.length / (took / 1000) : null;
  let most = { triangles: 0, calls: 0, at: 0 }, busy = { triangles: 0, calls: 0, at: 0 };
  for (const c of counts) { if (c.triangles > most.triangles) most = c; if (c.calls > busy.calls) busy = c; }
  return {
    pictures: times.length, medianMs: some ? +mid.toFixed(1) : null, p95Ms: some ? +q(s, 0.95).toFixed(1) : null, worstMs: some ? +q(s, 1).toFixed(1) : null,
    fps, tookMs: took,                                           // measured pictures a second (not rounded; null if unknown) and the time its intervals took
    slow: times.filter((t) => t > goal * cfg.slow).length,       // pictures that missed the target pace by more than the share `slow`
    hitches: some ? times.filter((t) => t > mid * cfg.hitch).length : 0,    // pictures that took over `hitch` times the middle one
    mostTriangles: most.triangles, callsThere: most.calls, atPicture: most.at, mostCalls: busy.calls, trianglesThere: busy.triangles, callsAtPicture: busy.at,
  };
}

// cfg: config/measure.json's `probe`. tier: the setting's entry in config/showcase.json; name: the setting's name.
// frames: pictures in one lap, if not the config's (tests take a short walk).
// loaded: what the loading step says of itself (loading.js), if it ran.
export function makeProbe({ cfg, tier, name, commit = '', card = '', display = null, loaded = null, frames = cfg.frames }) {
  const goal = tier.targetFps ? 1000 / tier.targetFps : 1000 / 60, laps = [[], []], counts = [[], []];
  const facts = { done: false, text: '', setting: name };
  let n = 0, last = null;      // last: the time given to the picture before; null while there is none (0 is a time)
  const probe = {
    frames, total: frames * 2, facts,
    get n() { return n; },
    get done() { return facts.done; },
    get text() { return facts.text; },
    view: (k = n) => probeView(cfg, k, frames),
    // After picture n is drawn. ms: the time the browser or the headset gave this picture; the counts of what it drew.
    took(ms, triangles, calls) {
      if (facts.done) return true;
      const k = n < frames ? 0 : 1;
      const ok = typeof ms === 'number' && Number.isFinite(ms) && ms >= 0;      // a time that can be used; one that cannot is not guessed
      if (ok && last !== null && n % frames !== 0 && ms >= last) laps[k].push(ms - last);   // the first picture of each lap has no time of its own
      last = ok ? ms : null;
      counts[k].push({ triangles, calls, at: n % frames });
      n++;
      return n >= frames * 2;
    },
    // When took() has answered true. size: [w, h] drawn; programs: [at the start, after lap 1, at the end];
    // shadowTriangles, shadowCalls: what of the second lap's heaviest and busiest pictures was the shadow maps, if it
    // could be read; eyesDrawn: 2 where the counts given to took() were already a headset's whole frame.
    finish({ size, programs = null, shadowTriangles = 0, shadowCalls = 0, eyesDrawn = 1 }) {
      const a = lap(laps[0], counts[0], goal, cfg), b = lap(laps[1], counts[1], goal, cfg), budget = tier.budget ?? null;
      const line = (t, l) => `${t}   MEASURED ${l.fps === null ? '-' : l.fps.toFixed(1)} a second   middle ${ms1(l.medianMs)}   95 in 100 under ${ms1(l.p95Ms)}   worst ${ms1(l.worstMs)}\n        slower than the pace: ${l.slow} of ${l.pictures}   hitches: ${l.hitches}`;
      // the budget is for a whole frame: where it says eyes: 2 and one flat view was drawn, the view is counted twice and the shadow maps once
      let held = null;
      if (budget) {
        const eyes = eyesDrawn > 1 ? 1 : budget.eyes ?? 1, st = shadowTriangles, sc = shadowCalls;
        const tri = st + eyes * (b.mostTriangles - st), calls = sc + eyes * (b.mostCalls - sc);
        const say = (v, most) => `${num(v)} of ${num(most)} ${v > most ? 'OVER' : 'under'}`;
        // which it is: both eyes were drawn and counted, or one flat view was drawn and counted twice, or the budget is for one view
        const basis = eyesDrawn > 1 ? 'counted' : (budget.eyes ?? 1) > 1 ? 'estimated' : 'one view';
        const whose = basis === 'counted' ? 'a frame for two eyes, COUNTED: ' : basis === 'estimated' ? 'a frame for two eyes, ESTIMATED from one flat view: ' : '';
        held = { eyes: budget.eyes ?? 1, basis, triangles: tri, calls, overTriangles: tri > budget.triangles, overCalls: calls > budget.calls,
          text: `BUDGET  ${whose}triangles ${say(tri, budget.triangles)}   draw calls ${say(calls, budget.calls)}` };
      }
      Object.assign(facts, { done: true, displayMs: display, drew: size, pace: tier.targetFps ?? null, paceMs: +goal.toFixed(1), paceIs: 'target', first: a, second: b, programs, budget: held, loaded, card, commit });
      facts.text = [
        `PROBE   setting ${name}   ${size[0]} x ${size[1]} drawn   TARGET pace ${tier.targetFps ?? '-'} a second (${goal.toFixed(1)} ms)   display ${display ? display.toFixed(1) + ' ms' : '-'}`,
        line('LAP 1', a), line('LAP 2', b),
        `MOST    ${num(b.mostTriangles)} triangles (with ${num(b.callsThere)} draw calls) at picture ${b.atPicture}   ${num(b.mostCalls)} draw calls at picture ${b.callsAtPicture}`,
        ...(held ? [held.text] : []),
        ...(programs ? [`BUILT   programs: ${programs[0]} at the start, ${programs[1]} after lap 1, ${programs[2]} at the end`] : []),
        ...(loaded?.ran ? [`LOADING ${(loaded.ms / 1000).toFixed(1)} s for ${loaded.programs - loaded.programsBefore} programs, ${loaded.textures - loaded.texturesBefore} pictures, ${loaded.geometries - loaded.geometriesBefore} models`] : []),
        `CARD    ${card}`, `COMMIT  ${commit}`,
      ].join('\n');
      return facts;
    },
  };
  (globalThis.__play ??= {}).probe = () => facts;
  return probe;
}

// The flat page's probe. drawView(view, n): draws a view through the drawing path. words(text): shows the result.
export function runProbe({ renderer, drawView, cfg, tier, name, commit = '', card = '', words, display = null, loaded = null, frames = cfg.frames }) {
  const probe = makeProbe({ cfg, tier, name, commit, card, display, loaded, frames });
  const panel = words ?? ((text) => {
    let el = document.getElementById('probe');
    if (!el) { el = document.createElement('pre'); el.id = 'probe'; el.style.cssText = 'position:fixed;inset:0;z-index:900;margin:0;padding:4vh 4vw;background:#02040a;color:#dfe8ff;font:3vh/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;user-select:text;overflow:auto'; document.body.appendChild(el); }
    el.textContent = text;
  });
  const programs = () => renderer.info.programs?.length ?? 0;
  let p0 = 0, p1 = 0, most = { triangles: -1, at: 0 }, calls = { calls: -1, at: 0 };
  const loop = (ms) => {
    const n = probe.n;
    if (n === 0) p0 = programs();
    if (n === probe.frames) p1 = programs();
    drawView(probe.view(), n);
    const r = renderer.info.render;
    if (n >= probe.frames) { if (r.triangles > most.triangles) most = { triangles: r.triangles, at: n }; if (r.calls > calls.calls) calls = { calls: r.calls, at: n }; }
    if (!probe.took(ms, r.triangles, r.calls)) return;
    renderer.setAnimationLoop(null);
    const size = { x: renderer.domElement.width, y: renderer.domElement.height };
    // the second lap's heaviest picture and its busiest once more, to read what of each was the shadow maps
    const again = (i) => { drawView(probe.view(i), i); return renderer.counts?.()?.shadow ?? null; };
    const heavy = again(most.at), busy = again(calls.at);
    panel(probe.finish({ size: [size.x, size.y], programs: [p0, p1, programs()], shadowTriangles: heavy?.triangles ?? 0, shadowCalls: busy?.calls ?? 0 }).text);
  };
  // Tests only (tools/measure.mjs --cull): picture v of a walk of `lap` pictures a lap drawn once more, or any view
  // from any place (v: { pos, yaw, pitch, fov, torch }, n: its picture number), and what it cost. The walk's own
  // pictures and sums are not touched by it.
  (globalThis.__play ??= {}).probeDraw = (v, n = 0, lap = frames) => {
    drawView(typeof v === 'number' ? probeView(cfg, v, lap) : v, typeof v === 'number' ? v : n);
    const r = renderer.info.render, shadow = renderer.counts?.()?.shadow ?? null;
    return { triangles: r.triangles, calls: r.calls, shadowTriangles: shadow?.triangles ?? 0, shadowCalls: shadow?.calls ?? 0 };
  };
  renderer.setAnimationLoop(loop);
  return probe.facts;
}
