import * as THREE from 'three';
import { BODY_DT } from '../core/time.js';
import { floorLit } from '../core/play.js';
import { chair, radius, sides } from './chair-model.js';

const { clamp, degToRad, lerp, smootherstep } = THREE.MathUtils;
const pitch = Math.PI * 2 / sides, chord = 2 * radius * Math.sin(pitch / 2);
const rest = () => ({ x: 0, z: 0, swivel: 0, steer: 0, run: 0 });

// One contact track per attempt. Only the rules can make a noise or
// wake the Listener. A sneak still moves the chair, without a clatter.
export function buildOfficeChair(parent, maker, bearing) {
  const { root, upper, mounts, wheels, forks } = chair(true);
  const home = degToRad(bearing), rim = maker.knock;
  const pivot = new THREE.Matrix4(), axle = new THREE.Matrix4();
  floorLit(upper.material);
  root.userData.room = 'office';
  parent.add(root);
  let prev, now, struck, age, side, clear, rendered;

  function reset() {
    prev = now = rest();
    struck = clear = 0; age = Infinity; side = -1; rendered = null;
    show();
  }

  // Run on the body clock, including when drawing skips several steps.
  // Against the desk, deflect the seat into the open side instead of
  // pushing the player or letting the back go through the instrument.
  function step(b, knocks) {
    const x = b.x - maker.x, z = b.z - maker.z, impact = knocks[maker.i];
    prev = now;
    if (age >= 2 && !now.x && !now.z && !now.swivel && impact === struck &&
        (Math.abs(x) > rim || Math.abs(z) > rim)) return;
    if (impact !== struck) { struck = impact; age = 0; }
    else age += BODY_DT;
    let { x: u, z: v, run, steer } = now;
    const dx = u - x, dz = v - z, gap = Math.hypot(dx, dz);
    if (gap < rim) {
      if (!u && !v) side = x < 0 ? 1 : -1;
      clear = 0;
      // Slide along the face once the front casters run out of room.
      // A straight approach starts steering before reaching that stop.
      const aim = dz < 0 && Math.abs(dx) < -dz ? side * .34 : dx;
      const angle = Math.atan2(aim, dz);
      const sx = Math.sin(angle), sz = Math.cos(angle);
      const dot = dx * sx + dz * sz;
      const travel = Math.sqrt(dot * dot + rim * rim - gap * gap) - dot;
      u += sx * travel;
      v = Math.max(-.105, v + sz * travel);
      if (Math.hypot(u - x, v - z) < rim) {
        u = x + (Math.sign(u - x) || side) * Math.sqrt(rim * rim - (v - z) ** 2);
      }
    } else if (Math.hypot(x, z) > rim + .3) {
      // Settle back only once the guard has left the chair's path.
      clear += BODY_DT;
      if (clear > .25) {
        const left = Math.max(0, 1 - BODY_DT * .45 / Math.max(1e-6, Math.hypot(u, v)));
        u *= left; v *= left;
      }
    } else clear = 0;
    // Stay within the desk bay on a long sidestep.
    u = clamp(u, -.85, .85); v = Math.min(v, .65);
    const length = Math.hypot(u - now.x, v - now.z);
    if (length > 1e-7) {
      // The forks can roll in reverse; take the shorter pivot.
      const angle = Math.atan2(u - now.x, v - now.z);
      const reverse = Math.cos(angle - steer) < 0;
      const diff = angle - steer + (reverse ? Math.PI : 0);
      steer += Math.atan2(Math.sin(diff), Math.cos(diff));
      run += reverse ? -length : length;
    }
    const kick = age < .36 ? 1 - (1 - age / .36) ** 2 : 1 - smootherstep(age, .36, 2);
    const swivel = Math.max(degToRad(30) * smootherstep(Math.hypot(u, v), .04, .36), degToRad(47) * kick);
    if (length > 0 || now.swivel !== swivel) now = { x: u, z: v, swivel, steer, run };
  }

  function show(alpha = 1) {
    if (prev === now && rendered === now) return;
    const between = key => lerp(prev[key], now[key], alpha);
    const steer = between('steer'), run = between('run');
    const support = Math.round(run / chord), delta = Math.asin((run - support * chord) / radius);
    const roll = support * pitch + delta;
    root.position.set(maker.x + between('x'), radius * (Math.cos(delta) - 1), maker.z + between('z'));
    upper.rotation.y = home + between('swivel');
    pivot.makeRotationY(steer);
    axle.makeRotationX(roll).premultiply(pivot);
    for (let i = 0; i < mounts.length; i++) {
      wheels.setMatrixAt(i, axle.setPosition(mounts[i]));
      forks.setMatrixAt(i, pivot.setPosition(mounts[i]));
    }
    wheels.instanceMatrix.needsUpdate = forks.instanceMatrix.needsUpdate = true;
    rendered = prev === now || alpha === 1 ? now : null;
  }

  reset();
  return { step, show, reset, tall: upper.geometry.boundingBox.max.y,
    state: () => ({ x: root.position.x, z: root.position.z, turn: upper.rotation.y - home }) };
}
