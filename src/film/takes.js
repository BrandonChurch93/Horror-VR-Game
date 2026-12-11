// A take is a seed, an input track and staged cues; view(n) gives everything the picture needs at frame n.
// The judging takes (court-sweep, court-wide) and the look at one spot (spotTake) live in src/world/views.js, the quality team's
// file; TAKES holds them as before. Film takes are added here.
import { VIEWS, spotTake } from '../world/views.js';

export const TAKES = {
  ...VIEWS,
  // the whole building from above with the ceilings off: a check of the map, never a film shot
  'museum-overview': {
    name: 'museum-overview', frames: 1, fps: 60, room: null,
    view() {
      return { t: 0, pos: [30, 64, 47], yaw: 0, pitch: -Math.atan2(64, 27), fov: 38, torch: { on: false, yaw: 0, pitch: 0 }, flags: { hide: ['ceilings', 'sky', 'moonlight', 'dust'], lift: 3.4, noFog: true, noMoon: true } };
    },
  },
};

export { spotTake };
