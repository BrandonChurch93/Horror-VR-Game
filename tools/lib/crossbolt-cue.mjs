// R762. A court-wide trial, not an edit to the installed way.js.
// For a lit comparison, add plugin() to a PRIVATE Vite probe only.
// For a controller recording use trial(pool); its control stays loaded.
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {fileURLToPath} from 'node:url';
import {source as previous,refusal,success} from './bivouac-room.mjs';
export {refusal,success};

const file=new URL('../../src/xr/way.js',import.meta.url);
const eq=assert.deepStrictEqual;
// One connected, closed silhouette. Two crossed ties because a glove
// or an obstruction may cover either end. The middle and the two tips
// have the old depth. Scale and rotation use the existing local axes.
// No separate object, HUD, transparent pass, texture or per-frame mesh.
const profile=`
  const crossed = (() => {
    const { thick, long } = W.bar;
    const a = thick / 2, r = 3 * a, y = long / 2 - r;
    const tip = [
      [a, y - 2 * a], [r - a, y - r], [r, y - r + a], [a, y],
      [r, y + r - a], [r - a, y + r], [0, y + a],
      [a - r, y + r], [-r, y + r - a], [-a, y],
      [-r, y - r + a], [a - r, y - r], [-a, y - 2 * a],
    ];
    const points = tip.concat(tip.map(([u, v]) => [-u, -v]));
    const shape = new THREE.Shape(points.map(([u, v]) => new THREE.Vector2(u / thick, v / long)));
    const tie = new THREE.ExtrudeGeometry(shape, { depth: 1, steps: 1, bevelEnabled: false }).translate(0, 0, -0.5);
    return { up: tie, across: tie.clone().rotateZ(Math.PI / 2) };
  })();
`;

export function source(){
  let code=previous('stock'); // fails if the installed module has drifted
  function patch(before,after){
    eq(code.split(before).length,2,before);
    code=code.replace(before,()=>after);
  }
  const line="bar.name = 'way edge';";
  patch(line,line+profile);
  const reset='panel.visible = bar.visible = inner.visible = false; shown = null;';
  patch(reset,reset+' bar.geometry = box;');
  // spent means that the input has been consumed, even for a refusal.
  // Its latch can outlive tracking: never paint that as another press.
  patch('const color = c.spent ? GREEN : c.held',
    'const denied = !c.open && c.spent && c.held, accepted = c.open && c.spent;\n'+
    '    const color = denied ? 0x'+refusal+' : accepted ? GREEN : c.held');
  patch('glow = c.spent || c.held','glow = accepted || c.held');
  const across='const across = Math.atan2(-c.left2[1], c.left2[0]);';
  patch(across,across+`
    if (denied) {
      bar.geometry = c.kind === 'take' && !c.upright ? crossed.across : crossed.up;
      bar.rotation.y = across;
    }`);
  patch('function hide() { group.visible = false; cur = null;',
    'function hide() { group.visible = false; bar.geometry = box; cur = null;');
  return code;
}

// No output on disk. Match only the canonical game module, not a
// suffix, URL containing a query, second checkout or the controls.
export function plugin(){
  const id=fileURLToPath(file),code=source();
  return {name:'crossbolt-private-probe',enforce:'pre',load(path){return path===id?code:null;}};
}
export function expose(url=file){
  const hook='let a;export function initialize(d){a=d}export function load(u,c,n){return u===a.url?{format:"module",shortCircuit:true,source:a.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,code:source()}});
}
export async function trial(pool){
  const url=new URL(file);url.search='crossbolt';
  expose(url);
  const {makeWay}=await import(url.href);
  assert.notEqual(makeWay,pool.api.makeWay);
  return {...pool,api:{...pool.api,makeWay}};
}
