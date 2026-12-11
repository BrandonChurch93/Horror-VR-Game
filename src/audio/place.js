// Where a sound is, for the ear: which room, how far by the way a sound can travel (through doorways, not through
// walls), which doorway it comes out of, and what kind of echo its room has. Reads data/map.json only (rooms, doors).
// The walking distance is an estimate from the rooms and the door centres; furniture is not counted.

export function makePlaces(map, N) {
  const rooms = map.rooms.map((r) => {
    let area = 0, cx = 0, cz = 0;
    for (const [x0, z0, x1, z1] of r.rects) { const a = (x1 - x0) * (z1 - z0); area += a; cx += a * (x0 + x1) / 2; cz += a * (z0 + z1) / 2; }
    const [bx0, bz0, bx1, bz1] = r.rects.reduce((b, q) => [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])], [1e9, 1e9, -1e9, -1e9]);
    const long = Math.max(bx1 - bx0, bz1 - bz0), short = Math.min(bx1 - bx0, bz1 - bz0), volume = area * r.ceil;
    // the echo by size: a long thin room slaps, a very large one rings long, a middling one is a gallery, the rest are close
    const echo = long / short >= N.echo.thin ? 'slap' : volume >= N.echo.longOver ? 'long' : volume >= N.echo.galleryOver ? 'gallery' : 'close';
    return { id: r.id, rects: r.rects, floor: r.floor, ceil: r.ceil, x: cx / area, z: cz / area, volume, echo };
  });
  const byId = Object.fromEntries(rooms.map((r) => [r.id, r]));
  const doors = map.doors.map((d) => ({ code: d.code, x: d.x, z: d.y, a: d.a, b: d.b, kind: d.kind, corridor: d.a === 'corridor' || d.b === 'corridor' }));
  const doorsOf = {}; for (const r of rooms) doorsOf[r.id] = doors.map((d, i) => (d.a === r.id || d.b === r.id ? i : -1)).filter((i) => i >= 0);

  function roomAt(x, z) {
    for (const r of rooms) for (const [x0, z0, x1, z1] of r.rects) if (x >= x0 && x <= x1 && z >= z0 && z <= z1) return r;
    // just outside every room (in a wall, on a sill): the nearest one
    let best = null, bd = 1e9;
    for (const r of rooms) { const d = distToRoom(r, x, z); if (d < bd) { bd = d; best = r; } }
    return best;
  }
  function nearestIn(r, x, z) {
    let best = null, bd = 1e9;
    for (const [x0, z0, x1, z1] of r.rects) {
      const px = Math.min(Math.max(x, x0), x1), pz = Math.min(Math.max(z, z0), z1), d = Math.hypot(px - x, pz - z);
      if (d < bd) { bd = d; best = { x: px, z: pz }; }
    }
    return best;
  }
  const distToRoom = (r, x, z) => { const p = nearestIn(r, x, z); return Math.hypot(p.x - x, p.z - z); };

  // The way from an ear at (lx, lz) to a source at (sx, sz). Same room: straight. Otherwise the shortest chain of
  // doorways: { far (m along the way), straight (m), through: the doorways crossed, via: the doorway the ear hears it from }.
  const D = doors.length, dist = new Float64Array(D), prev = new Int32Array(D), done = new Uint8Array(D);
  function way(lx, lz, sx, sz, shut = null) {
    const straight = Math.hypot(sx - lx, sz - lz), A = roomAt(lx, lz), B = roomAt(sx, sz);
    if (!A || !B || A === B) return { far: straight, straight, through: [], via: null, room: B, ear: A };
    dist.fill(1e9); prev.fill(-1); done.fill(0);
    for (const i of doorsOf[A.id]) dist[i] = Math.hypot(doors[i].x - lx, doors[i].z - lz);
    let end = -1, best = 1e9;
    for (;;) {
      let u = -1, ud = 1e9;
      for (let i = 0; i < D; i++) if (!done[i] && dist[i] < ud) { ud = dist[i]; u = i; }
      if (u < 0 || ud >= best) break;
      done[u] = 1;
      const d = doors[u];
      if (d.a === B.id || d.b === B.id) { const total = ud + Math.hypot(d.x - sx, d.z - sz); if (total < best) { best = total; end = u; } }
      for (const rid of [d.a, d.b]) for (const v of doorsOf[rid]) {
        if (done[v]) continue;
        const nd = ud + Math.hypot(doors[v].x - d.x, doors[v].z - d.z);
        if (nd < dist[v]) { dist[v] = nd; prev[v] = u; }
      }
    }
    if (end < 0) return { far: straight, straight, through: [], via: null, room: B, ear: A };
    const chain = []; for (let u = end; u >= 0; u = prev[u]) chain.unshift(u);
    const through = chain.map((i) => ({ code: doors[i].code, kind: doors[i].kind, shut: !!(shut && shut(doors[i])) }));
    const first = doors[chain[0]];
    return { far: best, straight, through, via: { x: first.x, z: first.z }, room: B, ear: A };
  }

  // What the ear gets of a source: level, brightness, side, how much of the room's echo.
  // l: { x, z, yaw } (yaw 0 looks along -z, left is positive). Returns plain numbers; the engine sets them on its nodes.
  function hear(l, sx, sz, shut = null) {
    const w = way(l.x, l.z, sx, sz, shut), P = N.place;
    let g = P.ref / (P.ref + P.roll * Math.max(0, w.far - P.ref));
    g *= 1 - smoothstep(P.fadeFrom, P.max, w.far);
    let cut = P.open / (1 + w.far / P.airHalf);
    for (const t of w.through) { const k = t.shut ? P.shut : t.kind === 'arch' ? P.arch : P.door; g *= k.gain; cut *= k.cut; }
    // the side: from where the sound reaches the ear (the source, or the doorway it comes out of)
    const tx = (w.via ? w.via.x : sx) - l.x, tz = (w.via ? w.via.z : sz) - l.z, td = Math.hypot(tx, tz);
    const rx = Math.cos(l.yaw), rz = -Math.sin(l.yaw), fx = -Math.sin(l.yaw), fz = -Math.cos(l.yaw);
    const side = td > 1e-6 ? (tx * rx + tz * rz) / td : 0, front = td > 1e-6 ? (tx * fx + tz * fz) / td : 1;
    const nearK = Math.min(1, td / P.near);
    const pan = side * P.width * nearK;
    cut *= 1 - P.rear * Math.max(0, -front) * nearK;
    cut = Math.max(P.floor, Math.min(P.open, cut));
    // the echo falls off more slowly than the sound itself, so a far thing is mostly echo
    const send = Math.sqrt(g) * N.echo.send[w.room ? w.room.echo : 'close'];
    return { gain: g, cut, pan, send, echo: w.room ? w.room.echo : 'close', far: w.far, straight: w.straight, through: w.through.length, room: w.room ? w.room.id : null };
  }
  const smoothstep = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

  return { rooms, byId, doors, roomAt, nearestIn, way, hear };
}
