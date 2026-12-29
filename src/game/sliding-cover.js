import { MathUtils } from 'three';

// The velvet, spray strips and dust sheet each have two morph targets:
// drawn away for passage, and hanging back with an opening to look out.
// A hand drives the slide up to the single use accepted by the night.
// The same animation carries a keyboard or trigger-only player through.
export function slidingCover(h, weights) {
  function set(open, peeking) {
    weights[0] = open; weights[1] = peeking;
  }
  let last = 'free', held = 0;
  function show(b, elapsed = 0, caught = false) {
    const phase = b?.hidden === h.i ? b.phase : 'free';
    if (phase !== last) { held = weights[0]; last = phase; }
    if (phase === 'free') set(0, 0);
    else if (caught) set(1, 0);
    else if (phase === 'hidden') {
      const k = MathUtils.smoothstep(elapsed, 0, 0.32);
      set(1 - k, k);
    } else {
      const k = Math.max(held, MathUtils.smoothstep(elapsed, 0, 0.19));
      set(k, phase === 'exiting' ? 1 - k : 0);
    }
  }
  function slide(fraction, inside) {
    const k = inside ? Math.max(fraction, weights[0]) : fraction;
    set(k, inside ? 1 - k : 0);
  }
  return { i: h.i, show, slide, state: () => ({ opening: weights[0], peeking: weights[1] }) };
}
