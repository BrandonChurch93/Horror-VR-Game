// The sound engine: three buses (music, effects, creatures) into one master, one-shots, loops that hold while they are
// asked for, and placing (side, distance, muffling, the room's echo). It knows cue names and map points and nothing of
// the game. The same code runs on a live AudioContext and on an OfflineAudioContext; every time it is given is a
// context time, and nothing here reads a clock or draws a random number.

export function makeEngine(ctx, { bank, places, N, level = 1, stems = false }) {
  const live = typeof ctx.startRendering !== 'function';
  const node = {
    gain: (v = 1) => { const g = ctx.createGain(); g.gain.value = v; return g; },
  };
  // ---- buses
  const master = node.gain(level * N.master.level);
  const safety = ctx.createWaveShaper();            // never acts below the knee; above it, it bends towards N.master.top instead of clipping
  {
    const n = 2049, knee = N.master.knee, top = N.master.top, curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 4 - 2, a = Math.abs(x);     // the curve spans -2..2 (see the gain pair below)
      const y = a <= knee ? a : knee + (top - knee) * Math.tanh((a - knee) / (top - knee));
      curve[i] = Math.sign(x) * y;
    }
    safety.curve = curve;
  }
  const pre = node.gain(0.5), post = node.gain(1);     // the shaper reads -1..1, so halve into it; its curve is written for that
  const bus = { music: node.gain(N.bus.music), effects: node.gain(N.bus.effects), creatures: node.gain(N.bus.creatures) };
  const duck = node.gain(1);                          // the effects fall back under the warning music
  bus.effects.connect(duck);
  // ... and give up each playing music's own part of the range of pitch: one filter for each creature's music, flat until asked
  const clear = {}; let fx = duck;
  for (const [who, c] of Object.entries(N.music.clear)) {
    const f = ctx.createBiquadFilter(); f.type = c.type; f.frequency.value = c.f; if (c.q) f.Q.value = c.q; f.gain.value = 0;
    fx.connect(f); fx = f; clear[who] = f;
  }
  const outOf = { music: bus.music, effects: fx, creatures: bus.creatures };
  { const two = node.gain(1); outOf.music.connect(two); outOf.effects.connect(two); two.connect(master); outOf.creatures.connect(master); }

  // Adding up. A browser adds the things joined to one node in an order it does not promise, and adding three numbers
  // in another order can change the last bit: the same steps would not give the same samples. So nothing here is ever
  // joined three to a node. Each thing that sounds takes a place in a chain; a place adds its own thing to the rest of
  // the chain, two numbers, which is the same either way round. A place is free again once its thing has been silent
  // for N.rest seconds (by then what it gives is exactly nothing), and the lowest free place is taken, so the same steps
  // take the same places.
  function summer(dest) {
    const places = [];
    return (when, until = Infinity) => {
      let s = places.find((q) => q.until + N.rest < when);
      if (!s) { const n = node.gain(1); n.connect(places.length ? places[places.length - 1].node : dest); s = { node: n, until }; places.push(s); }
      s.until = until;
      return s;
    };
  }
  const into = { music: summer(bus.music), effects: summer(bus.effects), creatures: summer(bus.creatures) };
  master.connect(pre); pre.connect(safety); safety.connect(post);
  if (stems) {
    // eight channels: the mix (0, 1), then the stems before the master: music (2, 3), effects (4, 5), creatures (6, 7)
    const merge = ctx.createChannelMerger(8);
    const tap = (src, at) => { const s = ctx.createChannelSplitter(2); const st = node.gain(1); st.channelCount = 2; st.channelCountMode = 'explicit'; src.connect(st); st.connect(s); s.connect(merge, 0, at); s.connect(merge, 1, at + 1); };
    tap(post, 0); tap(outOf.music, 2); tap(outOf.effects, 4); tap(outOf.creatures, 6);
    ctx.destination.channelCount = 8; ctx.destination.channelCountMode = 'explicit'; ctx.destination.channelInterpretation = 'discrete';
    merge.connect(ctx.destination);
  } else post.connect(ctx.destination);

  // ---- cue buffers
  const buffers = new Map(), missing = new Set();
  let dropped = 0;
  function buffer(name) {
    // held by the cue the bank gives: a kept take that is read after its stand-in was first played takes its place
    // the next time the cue is started
    const cue = bank.get(name), had = buffers.get(name);
    if (had !== undefined && (had ? had.cue === cue : !cue)) return had;
    let b = null;
    if (!cue) missing.add(name);
    else { b = ctx.createBuffer(cue.ch.length, cue.ch[0].length, bank.rate); cue.ch.forEach((c, i) => b.copyToChannel(c, i)); b.looped = !!cue.loop; b.gain = cue.gain ?? 1; b.cue = cue; }
    buffers.set(name, b);
    return b;
  }

  // An echo has to be at the context's own rate (a browser refuses it otherwise). Offline, and live wherever the
  // browser gives the rate asked for, it already is; if not, it is stretched to fit, once, by straight lines.
  function atRate(b) {
    if (!b || b.sampleRate === ctx.sampleRate) return b;
    const k = b.sampleRate / ctx.sampleRate, n = Math.max(1, Math.floor(b.length / k)), out = ctx.createBuffer(b.numberOfChannels, n, ctx.sampleRate);
    for (let c = 0; c < b.numberOfChannels; c++) {
      const x = b.getChannelData(c), y = out.getChannelData(c);
      for (let i = 0; i < n; i++) { const p = i * k, j = Math.floor(p), f = p - j; y[i] = (x[j] * (1 - f) + (x[j + 1] ?? 0) * f) * k; }      // times k: the same energy in fewer samples
    }
    return out;
  }

  // ---- the room echoes: one set shared by the effects, and one of its own for each placed group (so a group can be cut dead)
  // An echo's node is dear to make: MEASURED in the test browser, giving the long echo to its node held the page for
  // about 30 ms, longer than a live step lies ahead (N.live.lead), so what that step started came a block late. So a
  // node can be made ahead of the step that needs it (`warm`, asked for by index.js; never offline), and a placed
  // group's own nodes are used again once they are silent. Which node an echo plays through changes no sample.
  const spare = {}, echoes = {};                      // by kind of echo: the nodes made and not in use, and how many were ever made
  function newEcho(cls) {
    const c = ctx.createConvolver(); c.normalize = false; c.buffer = atRate(buffer('echo.' + cls));
    echoes[cls] = (echoes[cls] ?? 0) + 1;
    return c;
  }
  const echoNode = (cls) => spare[cls]?.pop() ?? newEcho(cls);
  // makes at most `most` nodes, the long echoes first, until `each` of every kind have been made; says how many it made
  function warm(each, most = Infinity) {
    let n = 0;
    for (const cls of Object.keys(N.echo.send)) while ((echoes[cls] ?? 0) < each && n < most && bank.has('echo.' + cls)) { (spare[cls] ??= []).push(newEcho(cls)); n++; }
    return n;
  }
  function echoSet(join, when = 0) {
    const made = {};
    const set = (cls) => {
      if (!made[cls]) {
        const c = echoNode(cls);
        const inp = node.gain(1); inp.connect(c); c.connect(join(when).node);       // the echo keeps its place for good
        made[cls] = summer(inp); set.nodes.push({ cls, c, inp });
      }
      return made[cls];
    };
    set.nodes = [];
    return set;
  }
  const sharedEcho = { effects: echoSet(into.effects), creatures: echoSet(into.creatures), music: echoSet(into.music) };

  // ---- placing
  let ear = { x: 0, z: 0, yaw: 0 }, shut = null;
  const placed = new Set();
  const moveTo = (param, v, when, tau, first) => { if (first || tau <= 0) param.setValueAtTime(v, when); else param.setTargetAtTime(v, when, tau); };

  // at: { x, z } a map point, or 'self' (at the ear: no side, the ear's own room's echo)
  function placer(busName, at, when, own = false) {
    const input = node.gain(1), muffle = ctx.createBiquadFilter(), dist = node.gain(0), pan = ctx.createStereoPanner(), lean = ctx.createStereoPanner();
    muffle.type = 'lowpass'; muffle.Q.value = 0.5;
    const gate = own ? node.gain(1) : null, gateIn = own ? summer(gate) : null;
    const slots = [into[busName](when)];             // its place in the bus, and in each echo it sends to
    input.connect(muffle); muffle.connect(dist); dist.connect(pan); dist.connect(lean);     // `lean`: the echo leans to the thing's side, less than the thing itself
    if (gate) { pan.connect(gateIn(when).node); gate.connect(slots[0].node); } else pan.connect(slots[0].node);
    const echoIn = own ? echoSet(gateIn, when) : sharedEcho[busName];
    const sends = {};                                  // one send for each kind of echo this thing has stood in
    const p = { input, at, gate, until: Infinity, last: null, first: true, join: own ? summer(input) : null };
    // over at `until`: its places are free for the next thing once it has been silent for N.rest
    p.close = (until) => { p.until = until; for (const s of slots) s.until = until; };
    p.set = (t, tau = N.place.glide) => {
      const a = p.at === 'self' ? ear : p.at, h = places.hear(ear, a.x, a.z, shut), o = p.last;
      if (o && o.echo === h.echo && Math.abs(o.gain - h.gain) < 1e-4 && Math.abs(o.pan - h.pan) < 1e-4 && Math.abs(o.cut - h.cut) < 1 && Math.abs(o.send - h.send) < 1e-4) return o;
      moveTo(dist.gain, h.gain, t, tau, p.first); moveTo(muffle.frequency, h.cut, t, tau, p.first); moveTo(pan.pan, h.pan, t, tau, p.first); moveTo(lean.pan, h.pan * N.echo.lean, t, tau, p.first);
      if (!sends[h.echo]) { const s = echoIn(h.echo)(t); slots.push(s); sends[h.echo] = node.gain(0); lean.connect(sends[h.echo]); sends[h.echo].connect(s.node); }
      for (const k of Object.keys(sends)) moveTo(sends[k].gain, k === h.echo ? h.send / Math.max(h.gain, 1e-4) : 0, t, tau, p.first);
      p.first = false; p.last = h;
      return h;
    };
    // a group's own echoes ring on after it is over: it is taken apart when the longest of them has rung out, and
    // its echo nodes, silent by then, are there for the next group
    p.tail = () => (own ? echoIn.nodes.reduce((m, q) => Math.max(m, q.c.buffer?.duration ?? 0), 0) : 0);
    p.drop = () => {
      placed.delete(p);
      try { pan.disconnect(); lean.disconnect(); for (const k of Object.keys(sends)) sends[k].disconnect(); gate?.disconnect(); } catch { /* already gone */ }
      if (own) { for (const q of echoIn.nodes) { try { q.inp.disconnect(); q.c.disconnect(); } catch { /* already gone */ } (spare[q.cls] ??= []).push(q.c); } echoIn.nodes.length = 0; }
    };
    p.set(when);
    placed.add(p);
    return p;
  }

  function listener(l, when, tau) {
    ear = { x: l.x, z: l.z, yaw: l.yaw ?? 0 };
    for (const p of placed) {
      if (p.until >= when) { p.set(when, tau); continue; }
      // over: taken apart once the context's own time is past it. (Offline, every step is asked for before the
      // rendering starts, so nothing may be taken apart by the time it is asked at: it would never be heard.)
      if (p.until + 1 + p.tail() < ctx.currentTime) p.drop();
    }
  }

  // ---- one-shots
  const sounding = [];       // when each one-shot ends (context time): the count never waits on a browser event
  const played = {};         // how many times each cue was started (hits, and loops when they begin), for the check
  function shot(name, { bus: busName = 'effects', at = null, to = null, when, level: lv = 1, rate = 1, pan = 0 } = {}) {
    const b = buffer(name);
    if (!b) return null;
    for (let i = sounding.length - 1; i >= 0; i--) if (sounding[i] <= when) sounding.splice(i, 1);
    if (sounding.length >= N.voices) { dropped++; return null; }
    const src = ctx.createBufferSource(); src.buffer = b; src.playbackRate.value = rate;
    const g = node.gain(lv * b.gain);
    src.connect(g);
    const until = when + b.duration / rate + 0.05;
    let p = null;
    if (to) { g.connect(to.p.join(when, until).node); to.voices.add(src); }
    else if (at) { p = placer(busName, at, when); p.close(until); g.connect(p.input); }
    else if (pan) { const sp = ctx.createStereoPanner(); sp.pan.value = pan; g.connect(sp); sp.connect(into[busName](when, until).node); }
    else g.connect(into[busName](when, until).node);
    sounding.push(until);
    played[name] = (played[name] ?? 0) + 1;
    // live only: an ended one-shot is taken apart. Offline nothing is ever taken apart while rendering: the moment a
    // browser tells the page of an end is not a sample time, and the same steps must give the same samples.
    if (live) src.onended = () => { if (to) to.voices.delete(src); try { g.disconnect(); } catch { /* gone */ } };
    src.start(when);
    return { src, until, heard: p?.last ?? null };
  }

  // ---- a placed group: one moving thing (a creature) that many cues come out of, with a gate that can cut it dead
  const groups = new Map();
  function group(key, busName, at, when) {
    let g = groups.get(key);
    if (!g) {
      const p = placer(busName, { x: at.x, z: at.z }, when, true);
      g = { key, input: p.input, p, voices: new Set(), open: true };
      g.move = (to, t, tau = N.place.creatureGlide) => { p.at = { x: to.x, z: to.z }; return p.set(t, tau); };
      g.cut = (t) => {           // dead, echo and all, within a few thousandths of a second
        if (!g.open) return; g.open = false;
        p.gate.gain.setTargetAtTime(0, t, N.cut.tau);
        for (const s of g.voices) { try { s.stop(t + N.cut.tau * 10); } catch { /* not started */ } }
        for (const [k, l] of loops) if (l.to === g) { l.src.stop(t + N.cut.tau * 10); l.slot.until = t + N.cut.tau * 10; loops.delete(k); }
      };
      g.uncut = (t) => { if (g.open) return; g.open = true; p.gate.gain.setTargetAtTime(1, t + N.cut.tau * 10, N.cut.tau); };
      g.drop = (t, release = N.loop.release) => {      // fades, echo and all, and is then forgotten
        p.gate.gain.setTargetAtTime(0, t, release / 5);
        for (const s of g.voices) { try { s.stop(t + release * 2); } catch { /* not started */ } }
        p.close(t + release * 2); groups.delete(key);
      };
      groups.set(key, g);
    } else g.move(at, when);
    g.seen = true;
    return g;
  }

  // ---- loops: asked for again every step they last; a step that does not ask lets them go
  const loops = new Map();
  function loop(key, name, { bus: busName = 'effects', at = null, to = null, when, level: lv = 1, rate = 1, attack = N.loop.attack, release = N.loop.release, glide = N.loop.glide, offset = 0 } = {}) {
    let l = loops.get(key);
    if (l && l.name !== name) { let2go(key, l, when); l = null; }
    if (!l) {
      const b = buffer(name);
      if (!b) return null;
      const src = ctx.createBufferSource(); src.buffer = b; src.loop = true; src.playbackRate.value = rate;
      const g = node.gain(0); src.connect(g);
      let p = null, slot = null;
      if (to) { slot = to.p.join(when); g.connect(slot.node); }
      else if (at) { p = placer(busName, at, when); g.connect(p.input); }
      else { slot = into[busName](when); g.connect(slot.node); }
      g.gain.setValueAtTime(0, when);
      g.gain.setTargetAtTime(lv * b.gain, when, attack / 4);
      src.start(when, ((offset % b.duration) + b.duration) % b.duration);
      l = { name, src, g, p, to, slot, level: lv, rate, release, base: b.gain };
      played[name] = (played[name] ?? 0) + 1;
      loops.set(key, l);
    } else {
      if (Math.abs(lv - l.level) > 1e-4) { l.g.gain.setTargetAtTime(lv * l.base, when, glide); l.level = lv; }
      if (Math.abs(rate - l.rate) > 1e-4) { l.src.playbackRate.setTargetAtTime(rate, when, glide); l.rate = rate; }
      if (l.p && at && at !== 'self' && (at.x !== l.p.at.x || at.z !== l.p.at.z)) { l.p.at = { x: at.x, z: at.z }; l.p.set(when); }
    }
    l.seen = true;
    return l;
  }
  function let2go(key, l, when, release = l.release) {
    l.g.gain.setTargetAtTime(0, when, release / 5);
    l.src.stop(when + release * 2);
    if (l.p) l.p.close(when + release * 2);
    if (l.slot) l.slot.until = when + release * 2;
    loops.delete(key);
  }
  // the end of a step: whatever was not asked for in it stops at `when`
  function sweep(when) {
    for (const [k, l] of loops) { if (!l.seen) let2go(k, l, when); else l.seen = false; }
    for (const [, g] of groups) { if (!g.seen) g.drop(when); else g.seen = false; }
  }
  function end(when, release) {
    for (const [k, l] of loops) let2go(k, l, when, release ?? l.release);
    for (const [, g] of groups) g.drop(when, release);
  }

  return {
    ctx, bus, outOf, buffer, placer, listener, shot, group, loop, sweep, end, missing, warm,
    has: (name) => bank.has(name), groupOf: (key) => groups.get(key) ?? null,
    hasLoop: (k) => loops.has(k),
    drop: (k, when, release) => { const l = loops.get(k); if (l) let2go(k, l, when, release); },
    setDuck: (v, when, tau) => duck.gain.setTargetAtTime(v, when, tau),
    setClear: (who, dB, when, tau) => clear[who]?.gain.setTargetAtTime(dB, when, tau),
    setBus: (name, v, when, tau) => bus[name].gain.setTargetAtTime(v * N.bus[name], when, tau),
    setShut: (fn) => { shut = fn; },
    setMaster(v, when) {
      // A fade cannot advance while the audio clock is stopped. Set the
      // first sample on resume, especially when muting in the pause menu.
      const value = v * N.master.level;
      if (live && ctx.state === 'suspended') master.gain.setValueAtTime(value, when);
      else master.gain.setTargetAtTime(value, when, 0.02);
    },
    get ear() { return ear; },
    facts: () => ({ masterGain: master.gain.value, voices: sounding.length, dropped, loops: [...loops.keys()], groups: [...groups.keys()], placed: placed.size, missing: [...missing], played: { ...played }, echoes: { made: Object.values(echoes).reduce((x, y) => x + y, 0), spare: Object.values(spare).reduce((x, y) => x + y.length, 0) } }),
  };
}
