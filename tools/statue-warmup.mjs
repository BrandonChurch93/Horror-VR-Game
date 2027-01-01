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
const [statue, lamp, listener] = creatures.rigs;
const parts = [];
listener.root.traverse(o => { if (o.isMesh) parts.push(o); });
assert(parts.some(o => o.isSkinnedMesh) && parts.some(o => !o.isSkinnedMesh));
assert(parts.every(o => o.material === listener.mat));
const fade = scene.getObjectByName('Catch • room fade');
const shade = () => fade.material.uniforms.shade.value;
const queue = () => [mesh.renderOrder, mat.transparent, mat.blending];
const patrol = [0, false, NormalBlending], close = [fade.renderOrder + 1, true, NoBlending];
const pose = neck.quaternion.toArray();
function queues(subject = null) {
  assert.deepEqual(queue(), subject === statue ? close : patrol);
  for (const o of parts) {
    const m = o.material;
    assert.deepEqual([o.renderOrder, m.transparent, m.blending], subject === listener ? close : patrol, o.name);
    assert(m.depthTest && m.depthWrite, o.name);
  }
}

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
        const subject = root === statue.root ? statue : listener;
        assert.equal(root, subject.root);
        assert.equal(output, undefined, 'use the default display target');
        calls.push(root.name);
        await Promise.resolve();
        queues(subject);
        if (mode === 'interrupt ' + root.name) throw Error('interrupted');
        if (mode === 'lost after statue') lost = true;
      } else {
        queues();
        calls.push(output ? 'feed' : 'museum');
        if (mode === 'lost') lost = true;
      }
    },
  };
  const run = () => warmUp({ renderer, scene, camera, pipeline, view: {}, tier: { draw: { path, warm: {} } },
    prepareLunge: creatures.prepareLunge, officeOnly: mode === 'office', applyView() {},
    drawView() { queues(); calls.push(fade.visible ? 'museum draw' : 'office draw'); } });
  if (mode.startsWith('interrupt ')) await assert.rejects(run(), /interrupted/);
  else assert.equal((await run()).lost, lost);
  assert.deepEqual(calls, expected);
  queues();
  assert(!target && !fade.visible && shade() === 0);
}

await prepare('direct', 'interrupt statue', ['museum', 'statue']);
await prepare('direct', 'interrupt listener', ['museum', 'statue', 'listener']);
await prepare('direct', 'lost', ['museum']);
await prepare('direct', 'lost after statue', ['museum', 'statue']);
await prepare('post', 'office', ['office draw']);
await prepare('post', 'full', ['museum', 'statue', 'listener', 'museum draw', 'office draw']);
await prepare('direct', 'full', ['museum', 'statue', 'listener', 'museum draw', 'feed', 'feed draw', 'office draw']);

contact('beam', 1);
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
queues(statue);
creatures.reset();
checkSuit(true);
queues();
assert(!fade.visible && shade() === 0);

const at = [statue, lamp, listener].map((rig, i) => ({
  awake: true, mode: rig === listener ? 'hunt' : 'patrol', x: i - 2, z: -3, vx: 0, vz: 1,
}));
const eye = [0, rules.hand.eye, 0];
function hunt() {
  creatures.step(at, null, eye);
  creatures.place(at);
  assert(listener.root.visible && !fade.visible && shade() === 0);
  queues();
}
const attack = (i, k) => creatures.lunge(i, [0, -1], eye, Math.PI, k, .5 * k);
hunt();
attack(2, 0);
queues();
assert(!fade.visible);
attack(2, .5);
queues(listener);
assert(fade.visible && shade() > 0 && shade() < .94);
const version = listener.mat.version;
attack(2, 1);
assert.equal(listener.mat.version, version, 'no per-frame program change');
assert.equal(shade(), .94);
queues(listener);
creatures.dark();
queues();
assert(!fade.visible && shade() === 0);
attack(2, 1);
creatures.reset();
hunt();
attack(1, 1);
queues();
assert(!fade.visible && shade() === 0, 'the Lamplighter keeps normal room depth');
creatures.reset();
console.log('PASS: beam vs room, infrared and player lighting, Statue and Listener close-ups, no extra warmup draw, office skip, loss, interruption, sleeve width, wrist anchors, hunt, catch and retry.');
