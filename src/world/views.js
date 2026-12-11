// The judging views: the takes the room's stills and clips are drawn from, and the look at one spot.
// Moved here unchanged from src/film/takes.js on Dec 11, 2026 (kit/REQUESTS.md R3). This file belongs to the quality team;
// src/film/takes.js takes them from here, so TAKES still holds them.
const TAU = Math.PI * 2;
const ease = (u) => u * u * (3 - 2 * u);
const yawTo = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z));

export const VIEWS = {
  'court-sweep': {
    name: 'court-sweep', frames: 360, fps: 60, room: 'sculpture',
    view(n) {
      const t = n / 60, e = ease(Math.min(1, t / 6));
      const x = 17.6 - 4.2 * e, z = 37.3 - 1.1 * e;
      const y = 1.62 + 0.018 * Math.sin(t * TAU * 1.5);
      const yaw = yawTo(x, z, 9.6, 35.4) + 0.05 * Math.sin(t * 0.8);
      return {
        t, pos: [x, y, z], yaw, pitch: 0.06 + 0.015 * Math.sin(t * 1.1), fov: 62,
        torch: { on: true, yaw: 0.34 * Math.sin(t * 0.95 + 0.4), pitch: 0.05 + 0.07 * Math.sin(t * 1.7) },
      };
    },
  },
  // the room's wide view: a fixed camera high in a corner, and a guard's flashlight crossing the floor
  'court-wide': {
    name: 'court-wide', frames: 360, fps: 60, room: 'sculpture',
    view(n) {
      const t = n / 60, e = ease(Math.min(1, t / 6));
      const gx = 18.2 - 3.4 * e, gz = 36.9 - 0.7 * e; // the guard's hand, kept clear of the statues so none is lit from a metre away
      return {
        t, pos: [19.3, 4.1, 30.8], yaw: yawTo(19.3, 30.8, 8.2, 36.2), pitch: -0.3, fov: 58,
        torch: { on: true, pos: [gx, 1.3, gz], aim: [9.6 + 1.5 * Math.sin(t * 0.9), 1.9 + 0.5 * Math.sin(t * 1.3), 35.4] },
      };
    },
  },
};

// A look at one spot, for checking the build: ?take=spot&eye=x,y,z&aim=x,y,z&fov=70&torch=1&lift=0.8
// lift adds a plain work light so shapes and joins can be seen; it is never used in the film.
export function spotTake(q) {
  const num = (k, d) => (q.get(k) ? q.get(k).split(',').map(Number) : d);
  const eye = num('eye', [17.6, 1.62, 37.3]), aim = num('aim', [9.6, 1.8, 35.4]);
  const dx = aim[0] - eye[0], dy = aim[1] - eye[1], dz = aim[2] - eye[2];
  const lift = Number(q.get('lift') ?? 0);
  const view = {
    t: 0, pos: eye, yaw: yawTo(eye[0], eye[2], aim[0], aim[2]), pitch: Math.atan2(dy, Math.hypot(dx, dz)), fov: Number(q.get('fov') ?? 70),
    torch: { on: q.get('torch') !== '0', yaw: 0, pitch: 0 },
    flags: lift ? { lift, noFog: q.get('air') === '0' } : undefined,
  };
  return { name: 'spot', frames: 1, fps: 60, room: null, view: () => view };
}
