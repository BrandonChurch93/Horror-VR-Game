import { POT_OFFSETS } from './pottery-stands.js';

// Distances from the map's noise marker, not the centre of the room.
// The two outer post centres lie 10 cm in from the ends of the plinth.
export const POSTS = [-1.7, .05, 1.8];
const ROPE = Array.from({ length: 11 }, (_, i) => POSTS[0] + .35 * i);
const EASEL = [-.285, 0, .285];

// The route planner takes a series of overlapping discs. The player's
// collision and noise use the full segment, even between the samples.
export function displayOffsets(code) {
  if (code === 'N23') return POT_OFFSETS;
  if (code === 'N24') return EASEL;
  if (code === 'N25') return ROPE;
  return [0];
}

export function ropeContact(x, centre) {
  return Math.max(centre + POSTS[0], Math.min(centre + POSTS[2], x));
}

export function brushDistance(m, x, z) {
  let dx = x - m.x;
  if (m.code === 'N23') dx = Math.max(0, Math.abs(dx) - POT_OFFSETS[2]);
  if (m.code === 'N24') dx = Math.max(0, Math.abs(dx) - EASEL[2]);
  if (m.code === 'N25') dx = x - ropeContact(x, m.x);
  return Math.hypot(dx, z - m.z);
}

export function touchesEasel(x, z, radius) {
  return Math.abs(x) < .366 + radius && Math.abs(z) < .203 + radius;
}
