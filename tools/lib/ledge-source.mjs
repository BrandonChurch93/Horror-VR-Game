// R727. One low placement through the offer and pull. Never decide
// from the presence, position or state of a pursuer.
import assert from 'node:assert/strict';
import {source as hem} from './hem-source.mjs';

export function source(root='.'){
  const modules=hem(root);
  function replace(name,before,after){
    const k='src/xr/'+name+'.js';
    assert.equal(modules[k].split(before).length,2,before);
    modules[k]=modules[k].replace(before,()=>after);
  }
  replace('numbers','// R726: metres below the normal anchor, for an outward-facing entry',
    '// R727: metres below the normal anchor, for an initially outward entry');
  replace('numbers','aisle: { drop: 0.18,','aisle: { drop: 0.27,');
  replace('words',`  // Keep the ordinary anchor through the turn. Lower the board only
  // if both ends point out into the aisle, away from the lid. This is
  // evaluated at the board's own placement, not at the moving head.`,
    `  // R727: choose the low or ordinary line on the first offer.
  // Keep that choice while turning, including through the grip.
  // If either eye loses a corner, retire this placement for this offer.
  let aisleLow = null;`);
  replace('words','function aisleShelf(board, { view, spot })','function aisleShelf(board, { view, spot }, pitch)');
  replace('words','shelf = aisleShelf(small, aisle);','shelf = aisleShelf(small, aisle, pitch);');
  replace('words',
    '    if (n.far * (x * s + z * t) <= n.width / 2 * Math.abs(x * t - z * s)) return null;',
    `    aisleLow ??= n.far * (x * s + z * t) > n.width / 2 * Math.abs(x * t - z * s);
    if (!aisleLow) return null;`);
  replace('words','    p.y = Math.max(c.floor, p.y - c.drop);',
    `    // Only when keep() sets a new world anchor, compensate the vertical
    // drop for looking down. Limit the extra travel to half a board even
    // at a steep pitch. Tilting in place never moves the placed words.
    const drop = shelf?.base === board.at ? shelf.drop :
      Math.min(c.drop + n.height / 2, c.drop / Math.max(0, Math.cos(Math.min(0, pitch))));
    p.y = Math.max(c.floor, p.y - drop);`);
  replace('words','    return view.whole(corners, c.inside) ? { p, q, yaw: board.yaw, corners } : null;',
    `    if (!view.whole(corners, c.inside)) { aisleLow = false; return null; }
    return { p, q, yaw: board.yaw, base: board.at, drop, corners };`);
  replace('words','    if (!hadPrompt) shelf = null;',
    `    if (!hadPrompt) shelf = null;
    if (!hadPrompt || shell || !small.mesh.visible || !aisle || dockIs || about !== 'H17') aisleLow = null;`);
  return modules;
}
