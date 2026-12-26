// R715, isolated experiment. This module is NOT imported by the game.
// A pull and contact can share one movement tick. The simulated entry
// freezes, without ever bringing the guard under the vehicle. Remember
// that edge, not a time, seed, pose, grip or a particular chase tape.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {sha} from './listener-walk.mjs';

export function vanGap(box, x, z) {
  return Math.hypot(Math.max(box.x0 - x, 0, x - box.x1), Math.max(box.y0 - z, 0, z - box.y1));
}

export function outsideCatch(wasFree, phase, player, hide, who, xr) {
  if (!wasFree || phase !== 'caught' || player.phase !== 'entering' || who !== 'lamp' || xr.hide.eye === false) return null;
  const van = hide?.piece;
  if (hide?.code !== 'H2' || van?.id !== 'van' || van.shape !== 'rect' || !Number.isFinite(hide.roof)) return null;
  return vanGap(van, player.x, player.z) > xr.hide.clear ? van : null;
}

// While outside, guard the entire footprint, including the sill, rather
// than treating open air as the underside of a roof. Use *both* physical
// eyes, the actual interpolated rig and the current pose, even on a frame
// with no step. Never steer, clamp or move the head for clearance.
export function vanShade(van, pose, rig, xr) {
  if (!van) return 0;
  if (!pose || !pose.views.length) return 1;
  const c = Math.cos(rig.yaw), s = Math.sin(rig.yaw);
  const black = Math.max(xr.hide.clear, xr.dark.wallTo);
  let gap = Infinity;
  for (const view of pose.views) {
    const p = view.transform.position;
    const x = rig.x + c * p.x + s * p.z, z = rig.z - s * p.x + c * p.z;
    gap = Math.min(gap, rig.y + p.y, vanGap(van, x, z));
  }
  if (!Number.isFinite(gap) || gap <= black) return 1;
  if (gap >= xr.dark.wallFrom) return 0;
  return (xr.dark.wallFrom - gap) / (xr.dark.wallFrom - black);
}

export const original='2b309d88fd72e6594709ffb634148f18c9552ebeb3d7a301135b041467586ad3';
export function proposal(root='.'){
  let code=read(root+'/src/xr/index.js','utf8');
  assert.equal(sha(code),original);
  function edit(a,b){
    assert.equal(code.split(a).length,2,a);code=code.replace(a,()=>b);
  }
  const mark='  let cutWithoutGalleryExit = 0;';
  edit(mark,mark+'\n  let stoppedAtVan = null;');
  const enter="  session.on('enter', (s) => {";
  edit(enter,enter+'\n    stoppedAtVan = null;');
  const spot='  const spotNow = () => {';
  edit(spot,spot+"\n    if (stoppedAtVan && G.phase === 'caught') return null;");
  const step='        G.step(); n.steps++;';
  edit(step,[
    "        const freeBefore = was === 'night' && !hid && gb.state.phase === 'free';",
    step,
    "        if (G.phase !== 'caught') stoppedAtVan = null;",
    "        else if (was !== 'caught') stoppedAtVan = outsideCatch(freeBefore, G.phase, gb.state,",
    "          gb.hides[gb.state.hidden], G.caught()?.who, XR);"
  ].join('\n'));
  edit('const black = Math.max(b.dark, cut, w.black);',
    "const black = Math.max(b.dark, cut, w.black, ph === 'caught' ? vanShade(stoppedAtVan, pose, r, XR) : 0);");
  return code+'\n// Interrupted first step only. Normal entries keep their height and roof guards.\n'+
    [vanGap,outsideCatch,vanShade].map(f=>f.toString()).join('\n\n')+'\n';
}
