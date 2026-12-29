import { MathUtils } from 'three';
import { floorLit } from '../core/play.js';

// Reusable noise makers hang under the XR grip. Keep one mesh for
// pickup, flight, the impact and every later pickup, even after retry.
export function handledLoad(group, load, bearing, foot) {
  const tall = load.geometry.boundingBox.max.y;
  floorLit(load.material);
  group.add(load);
  // Keep the handle at the latest XR grip, including between body
  // samples. The same mesh comes off the stand and returns on retry.
  let strike = null, flying = false, bumped = false, yaw = bearing, base = 0;
  function place(q, held, seconds) {
    const parent = q.inHand ? held : group;
    if (load.parent !== parent) parent.add(load);
    // Spin with horizontal travel, not time: opening a stationary hand
    // drops the load straight down, with the label still facing you.
    if (flying && !q.home && !q.inHand)
      yaw += .47 * Math.hypot(load.position.x - q.x, load.position.z - q.z);
    if (q.home && !q.knocked) yaw = bearing;
    if (q.inHand || q.air || (q.home && !q.knocked)) strike = null;
    else if (flying || q.fallen) strike = seconds;
    flying = !!q.air;
    bumped = q.fallen;
    base = q.y;
    load.rotation.set(0, yaw, 0, 'YXZ');
    if (q.inHand) load.position.set(0, -tall / 2, 0);
    else load.position.set(q.x, q.y, q.z);
  }
  function show(seconds) {
    // Rock on the shoe after a landing or a bump. Animation
    // never emits a second clatter or changes the next pickup position.
    if (strike !== null) {
      const t = MathUtils.clamp((seconds - strike) / .52, 0, 1);
      const tilt = (bumped ? .18 : .27) * Math.sin(t * 5 * Math.PI) * (1 - t) ** 2;
      load.rotation.z = tilt;
      load.position.y = base + foot * Math.abs(Math.sin(tilt));
      if (t === 1) strike = null;
    }
  }
  return { tall, show, place };
}
