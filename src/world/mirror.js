import * as THREE from 'three';

// The room's reflection picture.
// A polished floor, brass, steel and worn oak have nothing to gleam with under baked light alone: the light sheet
// and the air lattice hold soft light only. So each finished room is drawn once, at start-up, as a cube picture from
// one fixed point: its shell (floor, walls, mouldings, ceiling, wells, skylights and the sky above them) in its own
// baked light and the moon, without the flashlight, the air, the furniture, the loose props or the creatures.
// three's own filter (PMREM) makes the blurred copies that rough surfaces need.
// A material in that room takes its mirror light from the picture and nothing else: the picture's soft part is
// switched off in the shader, because the soft light already comes from the sheet or the lattice.
// The lookup is corrected for the room's box, so what a surface mirrors lines up with the real walls and skylights.
// Furniture is left out of the picture on purpose: a cube picture can only place things on the box's faces, and a
// bench or a pedestal smeared onto the wall behind it is worse than none. Things in the room are mirrored by the
// film's floor mirror, a later step.
// A room of the rough pass has no picture of its own (its surfaces get no mirror light; a picture a room is a cost the
// rough pass does not pay). In another room's picture it is drawn whole, as the grey-box in its place was.

// the parts of a finished room that make its shell (data/rooms.json, "parts")
const SHELL = new Set(['floor', 'wall', 'trim', 'reveal', 'ceiling', 'well', 'iron', 'glass', 'sky']);

// three's own code for a standard material's mirror light, with two changes
function parsChunk() {
  let src = THREE.ShaderChunk.envmap_physical_pars_fragment;
  const swap = (from, to) => {
    if (!src.includes(from)) throw new Error('the reflection picture does not fit this version of three: missing "' + from + '"');
    src = src.replace(from, to);
  };
  // 1. no soft light from the picture
  swap('return PI * envMapColor.rgb * envMapIntensity;', 'return vec3( 0.0 );');
  // 2. look up where the mirrored ray meets the room's box, seen from the point the picture was drawn from
  swap(
    'reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );',
    'reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );\n\t\t\treflectVec = roomMirrorDir( reflectVec );',
  );
  return /* glsl */`
#ifdef USE_ENVMAP
	uniform vec3 roomMirrorMin;
	uniform vec3 roomMirrorMax;
	uniform vec3 roomMirrorAt;
	varying vec3 vMirrorPos;
	vec3 roomMirrorDir( in vec3 dir ) {
		vec3 d = dir + vec3( 1e-5 ) * ( vec3( 1.0 ) - step( vec3( 1e-5 ), abs( dir ) ) );
		vec3 leave = max( ( roomMirrorMin - vMirrorPos ) / d, ( roomMirrorMax - vMirrorPos ) / d );
		float t = max( min( leave.x, min( leave.y, leave.z ) ), 0.0 );
		return normalize( vMirrorPos + d * t - roomMirrorAt );
	}
#endif
` + src;
}

// The mirror this page made, for a material that is made after the rooms' pictures were drawn (a prop that changes room
// in a night, world/props.js): mirrorLit gives it the room's mirror light as main.js gives it to the others, and does
// nothing on a page that made no mirror (?mirror=0).
let made = null;
export function mirrorLit(material, roomId) { return made ? made.lit(material, roomId) : material; }

// M: the map (data/map.json). look: the look numbers. size: pixels along one side of a cube face.
export function makeMirror(renderer, M, look, { size = 256 } = {}) {
  const rooms = new Map();   // room id -> { texture, target, min, max, at }
  const level = look?.mirror?.level ?? 1;
  const PARS = parsChunk();
  const facts = { size, ms: 0, rooms: [] };

  // the box a room's picture is corrected for: its largest rectangle, wall face to wall face, floor to ceiling
  function boxOf(id) {
    const r = M.rooms.find((x) => x.id === id);
    if (!r) throw new Error('the map has no room called ' + id);
    const [x0, z0, x1, z1] = [...r.rects].sort((a, b) => (b[2] - b[0]) * (b[3] - b[1]) - (a[2] - a[0]) * (a[3] - a[1]))[0];
    const w = M.wall;
    const min = new THREE.Vector3(x0 + w, 0, z0 + w), max = new THREE.Vector3(x1 - w, r.ceil, z1 - w);
    const at = new THREE.Vector3((x0 + x1) / 2, Math.min(look?.mirror?.height ?? 1.6, r.ceil / 2), (z0 + z1) / 2);
    return { min, max, at };
  }

  // Draws the picture of every finished room. built: what loadRooms() gave. hide: things that are not part of any
  // room's shell (stand-ins, loose props, dust). torch: the flashlight, switched off for the picture.
  // moon: its shadow map is asked for again afterwards, because the hidden things were left out of it.
  function draw(scene, built, { hide = [], torch = null, moon = null } = {}) {
    const t0 = performance.now();   // for the record only: nothing drawn depends on it
    const was = {
      target: renderer.getRenderTarget(), autoClear: renderer.autoClear, fog: scene.fog, torch: torch?.visible,
      color: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha(),
    };
    const hidden = [];
    const off = (o) => { if (o && o.visible) { o.visible = false; hidden.push(o); } };
    hide.forEach(off);
    for (const room of built.group.children) for (const o of room.children) if (!SHELL.has(o.userData.part) && !(room.userData.rough && o.castShadow)) off(o);
    if (torch) torch.visible = false;
    scene.fog = null;
    renderer.autoClear = true;
    renderer.setClearColor(0x000000, 1);
    const filter = new THREE.PMREMGenerator(renderer);
    for (const id of built.ids) {
      if (built.group.getObjectByName(id)?.userData.rough) continue;
      const box = boxOf(id);
      const raw = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: false });
      const eye = new THREE.CubeCamera(0.05, 140, raw);
      eye.position.copy(box.at);
      eye.update(renderer, scene);
      const target = filter.fromCubemap(raw.texture);
      target.texture.name = `${id} reflection picture`;
      raw.dispose();
      rooms.get(id)?.target.dispose();
      rooms.set(id, { ...box, target, texture: target.texture });
      facts.rooms.push(id);
    }
    filter.dispose();
    for (const o of hidden) o.visible = true;
    if (torch) torch.visible = was.torch;
    scene.fog = was.fog;
    renderer.autoClear = was.autoClear;
    renderer.setClearColor(was.color, was.alpha);
    renderer.setRenderTarget(was.target);
    if (moon) moon.shadow.needsUpdate = true;
    facts.ms = Math.round(performance.now() - t0);
    return facts;
  }

  // Points a material at one room's picture (a creature will be pointed at the next room's as it goes through a door).
  // A room with no picture gives no mirror light.
  function move(material, roomId) {
    const u = material.userData.mirror;
    if (!u) return material;
    const r = rooms.get(roomId) ?? null;
    material.envMap = r ? r.texture : null;
    material.envMapIntensity = level;
    if (r) { u.roomMirrorMin.value.copy(r.min); u.roomMirrorMax.value.copy(r.max); u.roomMirrorAt.value.copy(r.at); }
    return material;
  }

  // Gives a standard material the room's mirror light. It keeps whatever shader change the material already carries
  // (baked light only, the room's air, a prop's wear) and keeps its programs apart from materials without a mirror.
  function lit(material, roomId) {
    if (!material.isMeshStandardMaterial) return material;
    if (!material.userData.mirror) {
      const u = { roomMirrorMin: { value: new THREE.Vector3() }, roomMirrorMax: { value: new THREE.Vector3() }, roomMirrorAt: { value: new THREE.Vector3() } };
      material.userData.mirror = u;
      const own = Object.hasOwn(material, 'onBeforeCompile') ? material.onBeforeCompile : null;
      const ownKey = own && Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey() : '';
      material.onBeforeCompile = (shader, r) => {
        if (own) own(shader, r);
        Object.assign(shader.uniforms, u);
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vMirrorPos;')
          .replace('#include <project_vertex>', [
            '#include <project_vertex>',
            '{',
            '\tvec4 mirrorPos = vec4( transformed, 1.0 );',
            '\t#ifdef USE_INSTANCING',
            '\t\tmirrorPos = instanceMatrix * mirrorPos;',
            '\t#endif',
            '\tvMirrorPos = ( modelMatrix * mirrorPos ).xyz;',
            '}',
          ].join('\n'));
        if (!shader.fragmentShader.includes('#include <envmap_physical_pars_fragment>')) throw new Error('the reflection picture found no place in the shader of ' + material.name);
        shader.fragmentShader = shader.fragmentShader.replace('#include <envmap_physical_pars_fragment>', PARS);
      };
      material.customProgramCacheKey = () => (ownKey ? `room-mirror+${ownKey}` : 'room-mirror');
      material.needsUpdate = true;
    }
    return move(material, roomId);
  }

  function dispose() { for (const r of rooms.values()) r.target.dispose(); rooms.clear(); }

  return (made = { rooms, facts, draw, lit, move, dispose });
}
