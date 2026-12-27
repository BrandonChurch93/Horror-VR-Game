// R763. A private Vite / controller probe. A raised X on the nailed
// board, opposite the draw of the glove. Not loaded by the game.
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {fileURLToPath} from 'node:url';
import {source as installed,refusal,success} from './bivouac-room.mjs';
export {refusal,success};

const file=new URL('../../src/xr/way.js',import.meta.url);
const eq=assert.deepStrictEqual;
// Keep the original handle, material, depth test and draw. The board
// at H12 is 50 mm deep, centred in the plane of the real grip. The back
// of the mark touches its front face; the relief stands 5 mm proud.
// No camera-facing element and no second target. The arm dimensions,
// separation and relief fit inside W.grip on both bar orientations.
const shape=`
  const crossed = (() => {
    const { thick: t, long: l } = W.bar;
    const outline = [[-1,-.6],[-.6,-1],[0,-.4],[.6,-1],[1,-.6],[.4,0],
      [1,.6],[.6,1],[0,.4],[-.6,1],[-1,.6],[-.4,0]];
    const handle = box.toNonIndexed();
    function emboss(side) {
      const flat = side === 0, x = flat ? l : t, y = flat ? t : l;
      const points = outline.map(([u,v]) => new THREE.Vector2(
        (2.75 * side + .9 * u) * t / x, ((flat ? 2.65 : 0) + 1.1 * v) * t / y));
      const stamp = new THREE.ExtrudeGeometry(new THREE.Shape(points),
        { depth: .005 / t, steps: 1, bevelEnabled: false }).translate(0, 0, .025 / t);
      const g = new THREE.BufferGeometry();
      for (const k of ['position', 'normal', 'uv']) {
        const a = handle.getAttribute(k), b = stamp.getAttribute(k);
        const values = new Float32Array(a.array.length + b.array.length);
        values.set(a.array); values.set(b.array, a.array.length);
        g.setAttribute(k, new THREE.BufferAttribute(values, a.itemSize));
      }
      return g;
    }
    return { left: emboss(-1), right: emboss(1), above: emboss(0) };
  })();
`;

export function source(){
  let code=installed('stock');
  const change=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  const line="bar.name = 'way edge';";
  change(line,line+shape);
  const reset='panel.visible = bar.visible = inner.visible = false; shown = null;';
  change(reset,reset+' bar.geometry = box;');
  change('const color = c.spent ? GREEN : c.held',
    'const denied = !c.open && c.spent && c.held, accepted = c.open && c.spent;\n'+
    '    const color = denied ? 0x'+refusal+' : accepted ? GREEN : c.held');
  change('glow = c.spent || c.held','glow = accepted || c.held');
  const axis='const across = Math.atan2(-c.left2[1], c.left2[0]);';
  change(axis,axis+`
    if (denied) {
      const [ox, oz] = c.out2, [lx, lz] = c.left2;
      const sign = ox * lz - oz * lx;
      bar.rotation.y = Math.atan2(ox, oz);
      if (c.kind === 'take' && !c.upright) {
        bar.geometry = crossed.above;
        bar.scale.set(W.bar.long, W.bar.thick, W.bar.thick);
        return;
      }
      bar.geometry = sign > 0 ? crossed.right : crossed.left;
    }`);
  change('function hide() { group.visible = false; cur = null;',
    'function hide() { group.visible = false; bar.geometry = box; cur = null;');
  return code;
}

export function plugin(){
  const id=fileURLToPath(file),code=source();
  return {name:'saltire-private-probe',enforce:'pre',load(path){return path===id?code:null;}};
}
export function expose(url=file,code=source()){
  const hook='let a;export function initialize(d){a=d}export function load(u,c,n){return u===a.url?{format:"module",shortCircuit:true,source:a.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,code}});
}
export async function trial(pool){
  const url=new URL(file);url.search='saltire';
  expose(url);
  const {makeWay}=await import(url.href);assert.notEqual(makeWay,pool.api.makeWay);
  return {...pool,api:{...pool.api,makeWay}};
}
