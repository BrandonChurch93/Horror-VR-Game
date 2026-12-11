import { BODY_DT } from '../core/time.js';

// Keyboard and mouse player for the flat screen. Walks on the 10 cm free grid from data/free.u8.
// Sticks and the headset arrive with the VR path in Phase 2; speeds come from config/rules.json then.
export function makePlayer({ start, free, NX, NY, res, speeds }) {
  const s = { x: start.x, z: start.y, px: start.x, pz: start.y, yaw: Math.PI, pitch: 0, eye: 1.62, torch: true, moving: 0 };
  const keys = new Set();
  const isFree = (x, z) => {
    const i = Math.floor(x / res), j = Math.floor(z / res);
    return i >= 0 && j >= 0 && i < NX && j < NY && free[j * NX + i] === 1;
  };
  const R = 0.22;
  const ok = (x, z) => isFree(x - R, z - R) && isFree(x + R, z - R) && isFree(x - R, z + R) && isFree(x + R, z + R);

  function step() {
    s.px = s.x; s.pz = s.z;
    let f = 0, r = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) r += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) r -= 1;
    const len = Math.hypot(f, r);
    s.moving = 0;
    if (!len) return;
    const v = keys.has('ShiftLeft') || keys.has('ShiftRight') ? speeds.run : keys.has('ControlLeft') || keys.has('KeyC') ? speeds.sneak : speeds.walk;
    s.moving = v;
    const sin = Math.sin(s.yaw), cos = Math.cos(s.yaw);
    const dx = ((-sin * f + cos * r) / len) * v * BODY_DT, dz = ((-cos * f - sin * r) / len) * v * BODY_DT;
    if (ok(s.x + dx, s.z)) s.x += dx;
    if (ok(s.x, s.z + dz)) s.z += dz;
  }

  function view(alpha, t) {
    return {
      t, pos: [s.px + (s.x - s.px) * alpha, s.eye, s.pz + (s.z - s.pz) * alpha], yaw: s.yaw, pitch: s.pitch, fov: 75,
      torch: { on: s.torch, yaw: 0, pitch: 0 },
    };
  }

  function bind(canvas) {
    addEventListener('keydown', (e) => { keys.add(e.code); if (e.code === 'KeyF') s.torch = !s.torch; });
    addEventListener('keyup', (e) => keys.delete(e.code));
    addEventListener('blur', () => keys.clear());
    canvas.addEventListener('click', () => { if (document.pointerLockElement !== canvas) canvas.requestPointerLock?.(); });
    addEventListener('mousemove', (e) => {
      if (document.pointerLockElement !== canvas) return;
      s.yaw -= e.movementX * 0.0022;
      s.pitch = Math.max(-1.45, Math.min(1.45, s.pitch - e.movementY * 0.0022));
    });
  }
  return { state: s, step, view, bind };
}
