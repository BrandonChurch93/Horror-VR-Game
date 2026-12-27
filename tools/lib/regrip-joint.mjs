// R749. An extra constraint on a load *already* returned to the cart.
// The existing body still chooses the item, validates the tracked
// anchor, integrates the throw and queues the noise. Never move the
// controller, change the offer or turn a closed hand into a new grab.
import {handoff} from './setdown-deck.mjs';

export function regrip(deck, epsilon) {
  let joint = null;
  const inside = (s, x, z) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1;
  function clear() { joint = null; deck.clear(); }
  function take(m, night) {
    const s = deck.surface(m, night);
    // Check restSide before deck.take clears it. A sideways load needs
    // its own support calculation; a floor pickup has no deck joint.
    joint = s && m.moved && !m.restSide && !m.air &&
      Math.abs(m.y - s.y) <= epsilon && inside(s, m.x, m.z)
      ? {s, home:[m.x, s.y, m.z], travel:0} : null;
    deck.take(m, night);
  }
  function grip(a) {
    deck.grip(a);
    const c = joint;
    if (!c) return null;
    if (!a || (!c.start && a[1] <= c.s.y + epsilon)) {
      joint = null;
      return null;
    }
    if (!c.start) {
      c.start = a.slice();
      c.offset = c.home.map((x, k) => x - a[k]);
      c.length = Math.hypot(...c.offset);
    }
    // Spend the error with actual travel. Waiting at a fixed pose, or
    // repeatedly tracing a tiny circle, must not reel the carrier up.
    c.travel = Math.max(c.travel, Math.hypot(...a.map((x, k) => x - c.start[k])));
    const keep = 1 - handoff(c.travel, c.length);
    c.foot = c.travel === 0 ? c.home.slice() : a.map((x, k) => x + keep * c.offset[k]);
    if (inside(c.s, c.foot[0], c.foot[2])) c.foot[1] = Math.max(c.foot[1], c.s.y);
    return c.foot;
  }
  function letGo(m, night, p) {
    // The launcher already used the constrained point, never add the
    // translation a second time or take velocity from the drawn wrist.
    joint = null;
    deck.letGo(m, night, p);
  }
  return {...deck, clear, take, grip, letGo, seat:() => joint?.foot?.slice() ?? null};
}
