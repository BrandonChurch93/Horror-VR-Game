// R726. A single in-memory alternative for the open upright sarcophagus.
// No actor or lamp query, saved image, seed or step number in the game.
// To reproduce, call source() on the installed version in hem-build.mjs.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFileSync} from 'node:fs';
import {sha} from './listener-walk.mjs';

export const originals={
  'src/xr/index.js':'7746c146e655a859a8de8afaa06b91fb6cce07945afc62373ab68d6cf6b713cf',
  'src/xr/numbers.js':'81a15636dfd4ffc53e0e47a209bf75579e3eac745f5e8c19927f3438bf590aca',
  'src/xr/words.js':'810d176428d59a2a0349bb6666ca5f85e225d3051932af6967f6d0bcbf6c6437'
};
export function source(root='.'){
  const mods={};
  for(const [k,h] of Object.entries(originals)){
    mods[k]=readFileSync(join(root,k),'utf8');assert.equal(sha(mods[k]),h);
  }
  function edit(id,a,b){
    const k='src/xr/'+id+'.js';
    assert.equal(mods[k].split(a).length,2,a);
    mods[k]=mods[k].replace(a,()=>b);
  }
  const enter='      words.frame({ sill, caseView,';
  edit('index',enter,`      // R726: the free, open H17 instruction only. The moving tablet
      // keeps its own clearance even after the button has been released.
      const aisleView = aboutNow === 'H17' && !gb.state.tablet && !G.tablet.group.visible
        ? promptEyes(renderer.xr.getCamera().cameras) : null;
      words.frame({ aisle: aisleView ? { view: aisleView, spot: fNow.o } : null, sill, caseView,`);
  const which='    caseLine: {';
  const before='    // R678: leave the open glass door clear.';
  edit('numbers',before,`    // R726: metres below the normal anchor, for an outward-facing entry
    // at the upright sarcophagus. Require the full plane in both eyes.
    aisle: { drop: 0.18, floor: 0.3, inside: 0.99 },
`+before);
  assert(mods['src/xr/numbers.js'].includes(which));
  const frame='  // once a frame. screen:';
  edit('words',frame,`  // Keep the ordinary anchor through the turn. Lower the board only
  // if both ends point out into the aisle, away from the lid. This is
  // evaluated at the board's own placement, not at the moving head.
  function aisleShelf(board, { view, spot }) {
    const n = W.prompt, c = W.aisle, s = Math.sin(board.yaw), t = Math.cos(board.yaw);
    const x = spot.x - spot.ex, z = spot.z - spot.ez;
    if (n.far * (x * s + z * t) <= n.width / 2 * Math.abs(x * t - z * s)) return null;
    const p = board.mesh.position.clone(), q = board.mesh.quaternion, corners = [];
    p.y = Math.max(c.floor, p.y - c.drop);
    for (const u of [-0.5, 0.5]) for (const v of [-0.5, 0.5])
      corners.push(new THREE.Vector3(n.width * u, n.height * v, 0).applyQuaternion(q).add(p).toArray());
    return view.whole(corners, c.inside) ? { p, q, yaw: board.yaw, corners } : null;
  }

`+frame);
  edit('words','caseView = null, pitch = 0','aisle = null, caseView = null, pitch = 0');
  const old="    shelf = !shell && small.mesh.visible && caseView && about === 'J7'\n      ? caseShelf(caseView, pitch, yaw) : null;";
  edit('words',old,`    if (!shell && small.mesh.visible && caseView && about === 'J7') shelf = caseShelf(caseView, pitch, yaw);
    else if (!shell && small.mesh.visible && aisle && !dockIs && about === 'H17') shelf = aisleShelf(small, aisle);
    else shelf = null;`);
  return mods;
}
