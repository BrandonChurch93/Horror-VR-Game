import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import HANDS from '../../data/hands.json';
import { propSurface } from './materials.js';
import { roomAt } from './copies.js';

// The two hands of the VR player (request R303 c): a pair of white cotton gloves, public/hands/left.glb and right.glb,
// made by pipeline/blender/hands.py (the record: data/hands.json). Each is one mesh of one surface with a skeleton:
// one draw call a hand in each eye's picture, none in a shadow map (a hand casts no shadow; it takes them).
//
// The frame is the stand-in's (src/xr/hands.js): fingers along -z, y up, the palm's middle at the origin; the left
// palm faces +x, the right -x. So a hand goes where the stand-in's group went:
//   const { left, right } = await loadHands();      // nothing is fetched before this is called
//   frame.add(left.group);                          // a THREE.Group; place and turn it as the stand-in's
//   left.curl(index, rest, thumb)                   // 0 open to 1 closed: the first finger, the other three, the
//                                                   // thumb (left out: as the other three). Any value, each frame.
// A hand is lit as a copy is (world/copies.js): by the air of the room it is in, read at the palm's middle at every
// picture it is drawn in, and by the flashlight, the moon and the lamps as anything is.
// Closed fully (1) the fingers make a fist with nothing in it; round a grip they stop sooner: the caller says how far.

const FACES = ['Xp', 'Xn', 'Yp', 'Yn', 'Zp', 'Zn'];
const SET = { base: './', res: '1k', aniso: 4, air: null, parent: null };
let made = null;

// world/props.js says where the files are, which air there is and where a hand may stand for a test picture
export function handsSet(o) { Object.assign(SET, o); }

// makes a standard material take its soft light from six colours, as a copy does, here the same for the whole mesh
function handLit(material) {
  const six = { value: new Float32Array(18) };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.handAir = six;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform vec3 handAir[ 6 ];\nvarying vec3 vHandAir;')
      .replace('#include <defaultnormal_vertex>', [
        '#include <defaultnormal_vertex>',
        '{',
        '\tvec3 handN = inverseTransformDirection( transformedNormal, viewMatrix );',
        '\tvec3 handW = handN * handN;',
        '\tvHandAir = handW.x * ( handN.x > 0.0 ? handAir[ 0 ] : handAir[ 1 ] ) + handW.y * ( handN.y > 0.0 ? handAir[ 2 ] : handAir[ 3 ] ) + handW.z * ( handN.z > 0.0 ? handAir[ 4 ] : handAir[ 5 ] );',
        '}',
      ].join('\n'));
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHandAir;')
      .replace('#include <lights_fragment_maps>', [
        '#if defined( RE_IndirectDiffuse )',
        '\tirradiance = vHandAir;',
        '#endif',
        '#include <lights_fragment_maps>',
      ].join('\n'));
  };
  material.customProgramCacheKey = () => 'hand-air';
  material.userData.air = six;
  return material;
}

const P = new THREE.Vector3(), Q = new THREE.Quaternion();

async function one(side) {
  const fact = HANDS[side], gltf = await new GLTFLoader().loadAsync(SET.base + fact.file);
  const root = gltf.scene, group = new THREE.Group();
  let mesh = null;
  root.traverse((o) => { if (o.isSkinnedMesh) mesh = o; });
  if (!mesh) throw new Error(`${fact.file} holds no mesh with a skeleton`);
  const material = handLit(await propSurface(HANDS.surface, { base: SET.base, res: SET.res, aniso: SET.aniso }));
  material.name = `hand ${side}`;
  mesh.material = material;
  mesh.name = `hand: ${side}`;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;            // its box is the open hand's; a closed one near the view's edge must not be cut
  mesh.userData = { hand: side };
  const six = material.userData.air.value;
  mesh.onBeforeRender = () => {
    P.setFromMatrixPosition(group.matrixWorld);
    if (SET.air) SET.air.at(roomAt(P.x, P.z), P.x, P.y, P.z, six); else six.fill(0);
  };
  group.name = `hand ${side}`;
  group.add(root);
  group.updateMatrixWorld(true);
  // each finger's three bones, the rest turn of each and the line it closes about, in the bone's own frame
  const facing = new THREE.Vector3(side === 'left' ? 1 : -1, 0, 0), bones = {};
  root.traverse((o) => { if (o.isBone) bones[o.name] = o; });
  const fingers = ['thumb', 'index', 'middle', 'ring', 'little'].map((name) => {
    const three = [1, 2, 3].map((i) => bones[name + i]);
    if (three.some((b) => !b)) throw new Error(`${fact.file} has no bones ${name}1 to ${name}3`);
    const along = new THREE.Vector3().setFromMatrixPosition(three[2].matrixWorld).sub(new THREE.Vector3().setFromMatrixPosition(three[0].matrixWorld)).normalize();
    // a finger closes toward the palm: each bone about (its direction) x (the palm's facing). The thumb's first bone too
    // (it comes in front of the palm); its other two fold down across the fingers, about -x on either hand
    const toPalm = along.clone().cross(facing).normalize(), down = new THREE.Vector3(-1, 0, 0);
    return { name, bend: HANDS.bend[name === 'thumb' ? 'thumb' : 'finger'], joints: three.map((b, i) => ({ bone: b, rest: b.quaternion.clone(), about: (name === 'thumb' && i > 0 ? down : toPalm).clone().applyQuaternion(b.getWorldQuaternion(new THREE.Quaternion()).invert()) })) };
  });
  const state = { index: 0, rest: 0, thumb: 0 };
  function curl(index = 0, rest = 0, thumb = rest) {
    Object.assign(state, { index, rest, thumb });
    for (const f of fingers) {
      const a = HANDS.rest + (1 - HANDS.rest) * (f.name === 'thumb' ? thumb : f.name === 'index' ? index : rest);
      f.joints.forEach((j, i) => j.bone.quaternion.copy(j.rest).multiply(Q.setFromAxisAngle(j.about, f.bend[i] * a)));
    }
  }
  curl(0, 0);
  return { side, group, mesh, curl, state, triangles: fact.triangles };
}

// both hands, loaded once; a second call gives the same pair
export function loadHands() { return (made ??= Promise.all([one('left'), one('right')]).then(([left, right]) => ({ left, right }))); }

// tests only (tools/still.mjs --hands): a hand stood in the scene by itself, with no headset
//   pose('left', x, y, z, ry, rx, rz, index, rest, thumb)   degrees, turned in the order YXZ as a copy is; show('left', false)
(globalThis.__play ??= {}).hands = {
  async pose(side, x, y, z, ry = 0, rx = 0, rz = 0, index = 0, rest = 0, thumb = rest) {
    if (!SET.parent?.parent) return false;
    const h = (await loadHands())[side];
    if (!h) throw new Error(`there is no hand "${side}" (there are: left, right)`);
    const rad = Math.PI / 180;
    h.group.position.set(x, y, z);
    h.group.rotation.set(rx * rad, ry * rad, rz * rad, 'YXZ');
    h.curl(index, rest, thumb);
    h.group.visible = true;
    SET.parent.parent.add(h.group);
    return true;
  },
  async show(side, on = true) { const h = (await loadHands())[side]; h.group.visible = !!on; return true; },
  facts: () => ({ record: HANDS, loaded: !!made }),
};
