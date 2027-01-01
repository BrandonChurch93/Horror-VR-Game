// node tools/statue-warmup.mjs
// Run the real loading and catch code with a recording compiler. The GPU
// check in FLOWS.md separately observes which programs WebGL actually uses.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
import { Scene, PerspectiveCamera, NormalBlending, NoBlending, ShaderLib, Vector3 } from 'three';
import { buildCreatures } from '../src/creatures/standins.js';

// Read the visibility tables as Vite does in the game.
register('data:text/javascript,' + encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
const { warmUp } = await import('../src/core/loading.js');
globalThis.requestAnimationFrame = done => done(performance.now());
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const rules = read('config/rules.json'), creatures = buildCreatures(read('data/map.json'), rules);
const scene = new Scene(), camera = new PerspectiveCamera();
scene.add(creatures.group);
const { mesh, mat, neck } = creatures.rigs[0];
// The close-up adds geometry inside the original draw. Separate submeshes
// would miss the lunge's render order and disappear behind the room fade.
const castingMeshes = [];
creatures.rigs[0].root.traverse(o => { if (o.isMesh) castingMeshes.push(o); });
assert.equal(castingMeshes.length, 1);
assert.equal(castingMeshes[0], mesh);
assert(mesh.isSkinnedMesh && mesh.material === mat && !Array.isArray(mat));
assert.equal(mesh.geometry.groups.length, 0);
for (const [name, attr] of Object.entries(mesh.geometry.attributes)) {
  assert.equal(attr.count, mesh.geometry.attributes.position.count, name);
  assert(attr.array.every(Number.isFinite), name);
}
const fade = scene.getObjectByName('Statue catch • room fade');
const shade = () => fade.material.uniforms.shade.value;
const queue = () => [mesh.renderOrder, mat.transparent, mat.blending];
const patrol = [0, false, NormalBlending], close = [fade.renderOrder + 1, true, NoBlending];
const pose = neck.quaternion.toArray();

// A tablet draw borrows the same casting as the player. Both programs
// must use the current view, even if one compiled with the feed active.
function casting() {
  const shader = { ...ShaderLib.standard, uniforms: {} };
  mat.onBeforeCompile(shader);
  const src = shader.fragmentShader, hold = src.indexOf('if (uBeamHold * uPlayerView');
  assert(hold > src.indexOf('getShadow( spotShadowMap') && src.indexOf('getShadow( spotShadowMap') >= 0);
  assert(hold < src.indexOf('#undef SPOT_LIGHT_MAP_INDEX'));
  return shader.uniforms;
}
const player = casting();
const figure = { awake: true, lit: true, x: 0, z: -8 };
const contact = (reason, expected, change = {}) => {
  creatures.place([{ ...figure, ...change }], reason);
  assert.equal(player.uBeamHold.value, expected);
};
assert.equal(player.uPlayerView.value, 1);
assert.equal(player.uBeamHold.value, 0);
contact('beam', 1);
creatures.onCamera(true);
const cameraFeed = casting();
assert.equal(cameraFeed.uBeamHold, player.uBeamHold);
assert.equal(player.uPlayerView.value, 0);
assert.equal(cameraFeed.uPlayerView.value, 0);
creatures.onCamera(false);
assert.equal(cameraFeed.uPlayerView.value, 1);
assert.equal(cameraFeed.uBeamHold.value, 1);
contact('room', 0);
contact('beam', 0, { lit: false });
contact('beam', 0, { awake: false });
contact('beam', 1);
contact(null, 0); // released or hidden even if still lit on the previous rules step
contact('beam', 1);
creatures.reset();
assert.equal(player.uBeamHold.value, 0);
assert.equal(player.uMetal.value.getHexString(), rules.stage.statue.bronze.slice(1));

async function prepare(path, mode, expected) {
  let lost = false, target = null;
  const calls = [];
  const renderer = {
    getContext: () => ({ isContextLost: () => lost }), info: { memory: {} },
    getRenderTarget: () => target, setRenderTarget: t => { target = t; },
    clear() {}, render() { assert(target.isWebGLRenderTarget); calls.push('feed draw'); },
  };
  const pipeline = {
    async compile(world, lens, output, root) {
      assert.equal(world, scene);
      assert.equal(lens, camera);
      assert(fade.visible && shade() === 0, 'loading exposes the unlit backdrop');
      assert.deepEqual(neck.quaternion.toArray(), pose);
      if (root) {
        assert.equal(root, mesh);
        assert.equal(output, undefined, 'use the default display target');
        assert(root.isSkinnedMesh && root.material === mat);
        calls.push('lunge');
        await Promise.resolve();
        assert.deepEqual(queue(), close);
        if (mode === 'interrupt') throw Error('interrupted');
      } else {
        assert.deepEqual(queue(), patrol);
        calls.push(output ? 'feed' : 'museum');
        if (mode === 'lost') lost = true;
      }
    },
  };
  const run = () => warmUp({ renderer, scene, camera, pipeline, view: {}, tier: { draw: { path, warm: {} } },
    prepareLunge: creatures.prepareLunge, officeOnly: mode === 'office', applyView() {},
    drawView() { assert.deepEqual(queue(), patrol); calls.push(fade.visible ? 'museum draw' : 'office draw'); } });
  if (mode === 'interrupt') await assert.rejects(run(), /interrupted/);
  else assert.equal((await run()).lost, lost);
  assert.deepEqual(calls, expected);
  assert.deepEqual(queue(), patrol);
  assert(!target && !fade.visible && shade() === 0);
}

await prepare('direct', 'interrupt', ['museum', 'lunge']);
await prepare('direct', 'lost', ['museum']);
await prepare('post', 'office', ['office draw']);
await prepare('post', 'full', ['museum', 'lunge', 'museum draw', 'office draw']);
await prepare('direct', 'full', ['museum', 'lunge', 'museum draw', 'feed', 'feed draw', 'office draw']);

contact('beam', 1);
const statue = creatures.rigs[0];
const wrist = (part, sign) => new Vector3(0, part.at[1] + sign * part.box[1] / 2, 0)
  .applyMatrix4(part.on.matrixWorld);
const sleeves = statue.arms.map((arm, i) => {
  const cloth = statue.shapes.find(s => s.name === 'arms ' + i);
  const hand = statue.shapes.find(s => s.name === 'hands ' + i);
  assert.equal(hand.on, arm.children[0]);
  const bone = mesh.skeleton.bones.indexOf(cloth.on);
  const indices = mesh.geometry.attributes.skinIndex;
  assert(bone >= 0 && indices.array.some((v, j) => !(j % 4) && v === bone), 'coat is skinned to the tested joint');
  return { cloth, hand };
});
function checkSuit(rest = false) {
  statue.root.updateMatrixWorld(true);
  for (const { cloth, hand } of sleeves) {
    const scale = new Vector3().setFromMatrixScale(cloth.on.matrixWorld).divideScalar(statue.root.scale.x);
    assert(Math.abs(scale.x - 1) < 1e-8 && Math.abs(scale.z - 1) < 1e-8, 'sleeve keeps its girth');
    assert(rest ? Math.abs(scale.y - 1) < 1e-8 : scale.y > 0 && scale.y <= 1 + 1e-8);
    assert(wrist(cloth, -1).distanceTo(wrist(hand, 1)) < 1e-8, 'wrist stays at the cuff');
    const size = new Vector3().setFromMatrixScale(hand.on.matrixWorld);
    assert(size.distanceTo(new Vector3(1, 1, 1)) < 1e-8, 'hand retains its size');
  }
}
checkSuit(true);
for (const k of [0, .4, .8, 1]) {
  creatures.lunge(0, [0, -1], [0, rules.hand.eye, 0], Math.PI, k, .5 * k);
  checkSuit();
  if (k === .8) assert(sleeves.every(({ cloth }) => cloth.on.scale.y < .2), 'exercise the tightly bent pose');
}
assert.equal(player.uBeamHold.value, 0);
assert(fade.visible && shade() > 0);
assert.deepEqual(queue(), close);
creatures.reset();
checkSuit(true);
assert.deepEqual(queue(), patrol);
assert(!fade.visible && shade() === 0);
console.log('PASS: beam vs room, infrared and player lighting, one close-up compile, no extra draw, office skip, loss, interruption, sleeve width, wrist anchors, catch and retry.');
