import { POT_OFFSETS } from './pottery-stands.js';

// Distances from the map's noise marker, not the centre of the room.
// The two outer post centres lie 10 cm in from the ends of the plinth.
export const POSTS = [-1.7, .05, 1.8];
const ROPE = Array.from({ length: 11 }, (_, i) => POSTS[0] + .35 * i);
const EASEL = [-.285, 0, .285];
const CHEST = [-.16, 0, .16];
// From the pump to the rounded ends of the forks, away from the
// packing bench. Keep the whole truck in the compass and stride tests.
export const FORKS = .96;

// The frames rest diagonally against the corner of the south rack.
// Keep the tip of the short frame out of the narrow path to the valve.
export const FRAMES = { x: -.12, z: .18, yaw: 1.13, half: .39 };
const c = Math.cos(FRAMES.yaw), s = Math.sin(FRAMES.yaw);
function alongRack(x, z) {
  return (x - FRAMES.x) * c - (z - FRAMES.z) * s;
}
function fromRack(x, z) {
  return (x - FRAMES.x) * s + (z - FRAMES.z) * c;
}

// The route planner takes a series of overlapping discs. The player's
// collision and noise use the full segment, even between the samples.
export function displayOffsets(code) {
  if (code === 'N1') return [0, -.33, -.66, -FORKS].map(z => [0, z]);
  if (code === 'N5') return [-FRAMES.half, 0, FRAMES.half].map(u =>
    [FRAMES.x + u*c, FRAMES.z - u*s]);
  const line = { N4: CHEST, N23: POT_OFFSETS, N24: EASEL, N25: ROPE }[code] ?? [0];
  return line.map(u => [u, 0]);
}

export function ropeContact(x, centre) {
  return Math.max(centre + POSTS[0], Math.min(centre + POSTS[2], x));
}

export function brushDistance(m, x, z) {
  let dx = x - m.x;
  if (m.code === 'N1') return Math.hypot(dx, z - Math.max(m.z - FORKS, Math.min(m.z, z)));
  if (m.code === 'N4') dx = Math.max(0, Math.abs(dx) - CHEST[2]);
  if (m.code === 'N5') return Math.hypot(Math.max(0, Math.abs(alongRack(dx,z-m.z)) - FRAMES.half),
    fromRack(dx,z-m.z));
  if (m.code === 'N23') dx = Math.max(0, Math.abs(dx) - POT_OFFSETS[2]);
  if (m.code === 'N24') dx = Math.max(0, Math.abs(dx) - EASEL[2]);
  if (m.code === 'N25') dx = x - ropeContact(x, m.x);
  return Math.hypot(dx, z - m.z);
}

export function touchesDock(code, x, z, radius) {
  if (code === 'N1') return Math.abs(x) < .275 + radius && z > -FORKS - radius && z < .19 + radius;
  if (code === 'N2') return Math.hypot(x,z) < .294 + radius;
  return Math.abs(x) < .17 + radius && Math.abs(z) < .122 + radius;
}

export function touchesStorage(code, x, z, radius) {
  if (code === 'N4') return Math.abs(x) < .31 + radius && Math.abs(z) < .22 + radius;
  const depth = fromRack(x,z);
  return Math.abs(alongRack(x,z)) < FRAMES.half + radius && depth > -.33-radius && depth < .19+radius;
}

export function touchesEasel(x, z, radius) {
  return Math.abs(x) < .366 + radius && Math.abs(z) < .203 + radius;
}
