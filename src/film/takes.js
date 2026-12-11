// A take is a seed, an input track and staged cues; view(n) gives everything the picture needs at frame n.
// Until the rules run in the browser, the only take is the test one: a flashlight sweep of the Sculpture court.
const TAU = Math.PI * 2;
const ease = (u) => u * u * (3 - 2 * u);
const yawTo = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z));

export const TAKES = {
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
  // the whole building from above with the ceilings off: a check of the map, never a film shot
  'museum-overview': {
    name: 'museum-overview', frames: 1, fps: 60, room: null,
    view() {
      return { t: 0, pos: [30, 64, 47], yaw: 0, pitch: -Math.atan2(64, 27), fov: 38, torch: { on: false, yaw: 0, pitch: 0 }, flags: { hide: ['ceilings', 'sky', 'moonlight', 'dust'], lift: 3.4, noFog: true } };
    },
  },
};
