// R748. A one-way contact for the foot of the spray bottles, not a
// floor for the guard. This function is also the code in the trial body.
// No knowledge of the camera, draw rate, controller side, or tape.
// Keep the trial's existing travel curve in one place. Both the grip
// drawing and its physical support can use it; neither reads the other.
export function handoff(travel, bias) {
  const u = Math.min(1, travel / Math.min(.48, bias + .15));
  return u * u * (3 - 2 * u);
}

export function cartSurface(map, fallen, epsilon, simple = false) {
  const item = map.noise.find(m => m.code === 'N12');
  const cart = map.furn.find(f => f.id === 'cart' && f.room === item?.room);
  const at = fallen.place.find(p => p.code === item?.code && p.room === cart?.room);
  if (!item || cart?.shape !== 'rect' || at?.rot !== 0 || item.kind !== 'clatter' ||
      item.throw !== 'spray bottles') throw new Error('Missing cart surface');
  const [lo, hi] = fallen.box;
  const standing = { x0: cart.x0, x1: cart.x1, z0: cart.y0, z1: cart.y1, y: cart.h };
  const down = { x0: at.x + lo[0], x1: at.x + hi[0], z0: at.z + lo[2], z1: at.z + hi[2], y: hi[1] };
  for (const s of [standing, down]) {
    if (!Object.values(s).every(Number.isFinite) || !(s.y > 0 && s.x0 < s.x1 && s.z0 < s.z1))
      throw new Error('Invalid cart surface');
  }
  const surface = (m, night) => m.code !== item.code ? null : night.nmDone[m.i] > 0 ? down : standing;
  const inside = (s, x, z) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1;

  // A grip below the top is legal. It does not push the load through
  // the top. Remember where the load was supported *before* m.moved is
  // set. A still squeeze and release must not slide it to the projection
  // of the palm. On a low, short slide, spend the held offset exactly
  // once as the hand travels. Never wind it back up on a return path.
  // Keep the validated tracking data, offer distance and swing unchanged.
  let contact = null;
  function clear() { contact = null; }
  function take(m, night) {
    const s = surface(m, night);
    contact = s && inside(s, m.x, m.z) && (!m.moved || Math.abs(m.y - s.y) <= epsilon)
      ? { s, x: m.x, z: m.z, first: null, travel: 0, side: s === down && (!m.moved || m.restSide) } : null;
    if (s) m.restSide = false;
  }
  function grip(a) {
    const c = contact;
    if (!c) return;
    if (!a || !inside(c.s, a[0], a[2])) { clear(); return; }
    if (!c.first) c.first = a.slice();
    c.travel = Math.max(c.travel, Math.hypot(a[0]-c.first[0], a[1]-c.first[1], a[2]-c.first[2]));
  }
  function letGo(m, night, p) {
    const c = contact;
    clear();
    if (!c?.first || c.s !== surface(m, night) || p.i !== m.i ||
        !inside(c.s, p.x, p.z)) return;
    if (c.travel <= epsilon && p.y <= c.s.y && p.vx === 0 && p.vy === 0 && p.vz === 0) {
      p.x = c.x;
      p.z = c.z;
      // The cart and the item can be on their sides independently.
      // A fresh lift and a new night both clear this physical state.
      m.restSide = !simple && !!c.side;
    } else if (!simple && !c.side && c.first[1] < c.s.y - .002) {
      const dx = c.x-c.first[0], dy = c.s.y-c.first[1], dz = c.z-c.first[2];
      const keep = 1-handoff(c.travel, Math.hypot(dx, dy, dz));
      const x = p.x+dx*keep, z = p.z+dz*keep;
      if (!inside(c.s, x, z)) return;
      p.x = x;
      p.y += dy*keep;
      p.z = z;
    }
    p.y = Math.max(p.y, c.s.y);
  }

  // The original fixed-step solver has already applied gravity and its
  // wall stop. Intersect the actual segment, not its end column. Crossing
  // upwards, entering from below or passing a rim is not a landing.
  function land(s, x0, y0, z0, p) {
    if (!s || y0 < s.y || p.y > s.y || p.y >= y0) return false;
    const f = (y0 - s.y) / (y0 - p.y);
    const x = x0 + (p.x - x0) * f, z = z0 + (p.z - z0) * f;
    if (!inside(s, x, z)) return false;
    p.x = x;
    p.z = z;
    p.y = s.y;
    return true;
  }
  return { clear, take, grip, letGo, surface, land };
}
