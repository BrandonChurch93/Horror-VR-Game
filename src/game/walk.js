// Finds the way for a body with a width. The rules' walking graph treats everyone as a point; a body is `hand.body` wide and
// cannot stand on every point of it. This searches the 10 cm grid of places the body can stand, outward from where it wants
// to be, and gives the next place to walk at. The tablet reads the same grid for directions, never to move the player.
export function makeWalker(body, nav) {
  const NX = nav.NX, NY = nav.NY, S = nav.res, N = NX * NY;
  const cx = (i) => (i + 0.5) * S;
  const stand = new Uint8Array(N);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) stand[j * NX + i] = body.ok(cx(i), cx(j)) ? 1 : 0;
  const dist = new Int32Array(N), next = new Int32Array(N), BIG = 1 << 30;
  const buckets = Array.from({ length: 8 }, () => []);
  let goal = -1, reach = 0;
  // the nearest cell a body can stand in
  function cellNear(x, z, most = 12) {
    const ci = Math.floor(x / S), cj = Math.floor(z / S); let best = -1, bd = 1e9;
    for (let r = 0; r <= most && best < 0; r++) for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
      if (i < 0 || j < 0 || i >= NX || j >= NY || Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r || !stand[j * NX + i]) continue;
      const d = (cx(i) - x) ** 2 + (cx(j) - z) ** 2; if (d < bd) { bd = d; best = j * NX + i; }
    }
    return best;
  }
  // distances to `to` from everywhere, worked outward until `from` is settled (and a little beyond)
  function search(to, from) {
    dist.fill(BIG); for (const b of buckets) b.length = 0;
    dist[to] = 0; next[to] = to; buckets[0].push(to); goal = to; reach = BIG;
    let d = 0, left = 1, stopAt = BIG;
    while (left > 0 && d <= stopAt) {
      const b = buckets[d & 7];
      for (let q = 0; q < b.length; q++) {
        const c = b[q]; if (dist[c] !== d) continue;
        if (c === from && stopAt === BIG) stopAt = d + 60;
        const i = c % NX, j = (c - i) / NX;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          if (!di && !dj) continue; const a = i + di, e = j + dj; if (a < 0 || e < 0 || a >= NX || e >= NY) continue;
          const n = e * NX + a; if (!stand[n]) continue;
          if (di && dj && (!stand[j * NX + a] || !stand[e * NX + i])) continue;       // no cutting a corner
          const nd = d + (di && dj ? 7 : 5);
          if (nd < dist[n]) { dist[n] = nd; next[n] = c; buckets[nd & 7].push(n); left++; }
        }
      }
      left -= b.length; b.length = 0; d++;
    }
    reach = d;
  }
  // The place to walk at from (x, z) to get to (tx, tz); null when the body is as near as it can stand.
  function toward(x, z, tx, tz, lookAhead = 16) {
    const to = cellNear(tx, tz), from = cellNear(x, z, 4);
    if (to < 0 || from < 0) return null;
    if (from === to) { const end = body.ok(tx, tz) && body.walkable(x, z, tx, tz) ? [tx, tz] : [cx(to % NX), cx((to - to % NX) / NX)]; return Math.hypot(end[0] - x, end[1] - z) < 0.06 ? null : end; }
    if (goal !== to || dist[from] >= BIG || dist[from] > reach) search(to, from);
    if (dist[from] >= BIG) return null;                       // no way there for a body
    let c = from, best = null;
    for (let k = 0; k < lookAhead && c !== to; k++) {
      c = next[c]; const p = [cx(c % NX), cx((c - c % NX) / NX)];
      if (body.walkable(x, z, p[0], p[1])) best = p; else if (best) break;
    }
    return best ?? [cx(from % NX), cx((from - from % NX) / NX)];
  }
  return { toward, cellNear };
}
