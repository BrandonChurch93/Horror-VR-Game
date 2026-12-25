// R689. Nothing in this file is imported by the game. The experiment
// edits the VR presentation only, after the night has ended. The CPU
// replay and Vite test use the very same function.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha} from './listener-walk.mjs';

// Leave the contact and first half-turn alone. When the guard faces
// the locked hatch and the Statue is coming from behind, swing it in
// across the front, not on a full circle through the box. The last
// part is driven by the enlargement of the figure, which only changes
// during the dark intervals. Never turn the headset or scale a limb.
export function outside(p, b, from, w, c, rig, head) {
  const f = p.focus, box = f?.o?.piece;
  if (p.phase !== 'free' || f?.kind !== 'hide' || f.open !== false || box?.id !== 'sentry' ||
      from[1] <= p.z || p.z <= box.y1 || !(c.loom[0] > 1) || w <= 0.5) return;
  const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const grown = (rig.root.scale.x - 1) / (c.loom[0] - 1);
  const gap = b.hz - box.y1;
  const lock = smooth((Math.cos(b.look) - 0.6) / 0.3) * smooth((gap - c.reach) / c.clear) *
    smooth((box.h / 2 - gap) / c.reach) * smooth((from[1] - p.z) / c.reach);
  const hold = lock * (1 - smooth((grown - 0.74) / 0.15));
  if (!(hold > 0)) return;
  const curve = smooth((w - 0.5) / 0.36) * hold;
  const slide = smooth((grown - 0.3) / 0.57);
  const early = Math.min(c.reach, gap - 2 * c.clear);
  const depth = early + (c.reach + c.clear / 2 - early) * slide;
  const side = Math.max(-1, Math.min(1, (from[0] - p.x) / c.reach));
  const root = rig.root;
  rig.head.getWorldPosition(head);
  root.position.z += Math.max(0, b.hz - depth - head.z) * curve;
  root.position.y += (b.eye + Math.sin(b.head.pitch) * early - head.y) * curve;
  root.position.x += (side * c.clear - Math.sin(b.look) * depth) * curve;
}

// B: start turning in towards the guard with the headset presentation.
// Hold less sideways offset, and ease to a stop at the front of the box.
export function inside(p, b, from, w, c, rig, head) {
  const f = p.focus, box = f?.o?.piece;
  if (p.phase !== 'free' || f?.kind !== 'hide' || f.open !== false || box?.id !== 'sentry' ||
      from[1] <= p.z || p.z <= box.y1 || !(c.loom[0] > 1) || w <= 0) return;
  const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const grown = (rig.root.scale.x - 1) / (c.loom[0] - 1), gap = b.hz - box.y1;
  const lock = smooth((Math.cos(b.look) - 0.6) / 0.3) * smooth((gap - c.reach) / c.clear) *
    smooth((box.h / 2 - gap) / c.reach) * smooth((from[1] - p.z) / c.reach);
  const hold = lock * (1 - smooth((grown - 0.74) / 0.15));
  if (!(hold > 0)) return;
  const curve = smooth(w) * hold, slide = smooth((grown - 0.3) / 0.57);
  const early = Math.min(c.reach, gap - 2 * c.clear);
  const depth = early + (c.reach + c.clear / 2 - early) * slide;
  const side = Math.max(-1, Math.min(1, (from[0] - p.x) / c.reach));
  const offset = side * c.clear / 2 * (1 - smooth(grown / 0.75));
  const root = rig.root;
  rig.head.getWorldPosition(head);
  root.position.z += (b.hz - depth - head.z) * smooth(w * 2) * hold;
  root.position.y += (b.eye + Math.sin(b.head.pitch) * early - head.y) * curve;
  root.position.x += (b.hx + offset - Math.sin(b.look) * depth - head.x) * curve;
}

// C: the flat turn swings the whole room round. The corresponding VR
// orbit goes straight through the sentry box. Instead, take the head
// round the side the Statue came from, then grow into the normal reach.
// Only displace the rig: never the headset, hands, room or simulation.
export function across(p, b, from, w, c, rig, head, undo, eye) {
  const f = p.focus, box = f?.o?.piece;
  if (p.phase !== 'free' || f?.kind !== 'hide' || f.open !== false || box?.id !== 'sentry' ||
      from[1] <= p.z || p.z <= box.y1 || !(c.loom[0] > 1) || w <= 0) return;
  const smooth = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const gap = b.hz - box.y1, g = (rig.root.scale.x - 1) / (c.loom[0] - 1);
  const lock = smooth((Math.cos(b.look) - 0.6) / 0.3) * smooth((gap - c.reach) / c.clear) *
    smooth((box.h / 2 - gap) / c.reach) * smooth((from[1] - p.z) / c.reach);
  const hold = lock * (1 - smooth((g - 0.83) / 0.06));
  if (!(hold > 0)) return;
  // Recover the unrotated start even when no frame was drawn at w=0.
  // Use the exact joint; the catch report's 'from' is rounded to cm.
  rig.head.getWorldPosition(head);
  const x = head.x, y = head.y, z = head.z, root = rig.root;
  head.applyMatrix4(undo);
  const bow = (box.x1 - box.x0) / 2, side = Math.max(-1, Math.min(1, (from[0] - p.x) / c.reach));
  const close = smooth((g - 0.25) / 0.36), join = smooth((g - 0.63) / 0.26);
  const depth = Math.min(c.reach, gap - c.clear * (2 + close / 3));
  const dx = (1 - join) * side * c.clear * (0.35 + close / 2) - Math.sin(b.look) * depth;
  const dy = Math.sin(b.head.pitch) * depth - c.clear * close;
  const dz = depth + (c.reach + c.clear / 2 - depth) * join;
  const a = 1 - w, start = a * a * (1 + 2 * w), end = w * w * (1 + 2 * a);
  const out = 3 * a * a * w, back = 3 * a * w * w;
  root.position.x += (b.hx + (head.x - eye[0]) * start + dx * end + side * bow * (out + back) - x) * hold;
  root.position.y += (b.eye + (head.y - eye[1]) * start + dy * end - c.reach * out + 2 * c.clear * back - y) * hold;
  root.position.z += (b.hz + (head.z - eye[2]) * start - dz * end - (bow + c.clear) * out - z) * hold;
}

export const path='src/xr/index.js';
export const digest='195d2dc40d15bf7e0b5da759c58b476a71040fbaad8a32053ac12e0f06816ebf';
export const proposed='fe9015f3978bd7234123c957907ca3760c3535f25ba0f653333894c7c4fb6f21';
export function source(root='.',fn=across){
  const current=readFileSync(join(root,path),'utf8');
  const base=sha(current)===proposed
    ? execFileSync('git',['show','2c6dd8a59741c8d03475a3bab33a7db95c913e4d:'+path],{cwd:root,encoding:'utf8'})
    : current;
  assert.equal(sha(base),digest);
  const shift='    // where its head is now, for the light (flashlight below)';
  const install='export function installXR(o) {';
  for(const token of [shift,install])assert.equal(base.split(token).length,2);
  const extra=fn===across?', _m.copy(_f1).invert().premultiply(_f0), v.pos':'';
  const code=base.replace(install,()=>fn.toString().replace(/function (outside|inside)\(/,'function across(')+'\n\n'+install)
    .replace(shift,()=>`    if (who === 0) across(gb.state, b, caughtFrom, w, c, G.creatures.rigs[who], _ch${extra});\n`+shift);
  if(fn===across)assert.equal(sha(code),proposed);
  return {code,trial:sha(code)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('Trial',source().trial);
