import * as THREE from 'three';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';

// The light in a finished room's air, for whatever has no place on the room's baked sheet: anything that moves
// (creatures, hands, doors) and stand-ins. pipeline/blender/room.py bakes a lattice of points about a metre apart,
// each holding the light that arrives from six sides (as irradiance / pi, the same two passes as the sheet).
// Here it is a 3D texture: nx wide, ny high, six slabs of nz deep (east, west, up, down, south, north faces).
// A material lit this way takes its soft light from the lattice alone; the flat fill light is switched off for it.
// A room with no lattice yet gets a flat one that matches the fill light, so nothing changes there.

const GLSL = /* glsl */ `
uniform highp sampler3D roomAir;
uniform vec3 roomAirMin;
uniform vec3 roomAirInv;
uniform float roomAirDeep;
uniform float roomAirLevel;
varying vec3 vAirPos;
vec3 roomAirLight( vec3 p, vec3 n ) {
	vec3 t = ( p - roomAirMin ) * roomAirInv;
	t.z = clamp( t.z, 0.5 / roomAirDeep, 1.0 - 0.5 / roomAirDeep );
	vec3 w = n * n;
	vec3 far = step( n, vec3( 0.0 ) );
	vec3 c = w.x * texture( roomAir, vec3( t.xy, ( far.x + t.z ) / 6.0 ) ).rgb
		+ w.y * texture( roomAir, vec3( t.xy, ( 2.0 + far.y + t.z ) / 6.0 ) ).rgb
		+ w.z * texture( roomAir, vec3( t.xy, ( 4.0 + far.z + t.z ) / 6.0 ) ).rgb;
	return c * roomAirLevel;
}
`;

function volume(data, nx, ny, deep, type) {
  const t = new THREE.Data3DTexture(data, nx, ny, deep);
  t.format = THREE.RGBAFormat;
  t.type = type;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping;
  t.colorSpace = THREE.LinearSRGBColorSpace;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
}

// A material that wants a room's air before the air is there: world/rooms.js loads before the air and makes the
// materials of a room's pieces that the game shows and leaves out (request R272), which have no place on the room's
// baked sheet. It is lit the moment loadAir() has the lattices, or at once when it already has.
const WAITING = [];
let loaded = null;
export function airLit(material, roomId) {
  if (loaded) loaded.lit(material, roomId); else WAITING.push([material, roomId]);
  return material;
}

// index: data/rooms.json. look: the look numbers. baked: false gives every room the flat lattice (to compare).
export async function loadAir(index, base = './', look, { baked = true } = {}) {
  const ids = Object.keys(index).filter((id) => baked && index[id].air).sort();
  const files = await Promise.all(ids.map((id) => new EXRLoader().loadAsync(base + index[id].air.one)));
  const rooms = new Map();
  ids.forEach((id, i) => {
    const a = index[id].air;
    const [nx, ny, nz] = a.cells;
    const img = files[i].image;
    if (img.width !== nx || img.height !== 6 * nz * ny) throw new Error(`the air lattice of ${id} is ${img.width} x ${img.height}, not ${nx} x ${6 * nz * ny}`);
    rooms.set(id, {
      data: img.data, half: files[i].type === THREE.HalfFloatType, cells: [nx, ny, nz],
      map: volume(img.data, nx, ny, nz * 6, files[i].type),
      min: new THREE.Vector3(...a.min),
      inv: new THREE.Vector3(1 / a.size[0], 1 / a.size[1], 1 / a.size[2]),
      deep: nz,
      level: Math.PI * (look?.bake?.level ?? 1),
    });
  });

  // the flat lattice: one point, lit as the fill light lights a surface (sky colour from above, ground from below)
  const fill = look?.fill ?? { sky: '#8fa6c8', ground: '#2a2622', level: 0.06 };
  const up = new THREE.Color(fill.sky).multiplyScalar(fill.level), down = new THREE.Color(fill.ground).multiplyScalar(fill.level);
  const side = up.clone().lerp(down, 0.5);
  const flatData = new Uint16Array(6 * 4);
  [side, side, up, down, side, side].forEach((c, f) => {
    flatData.set([c.r, c.g, c.b, 1].map((v) => THREE.DataUtils.toHalfFloat(v)), f * 4);
  });
  const flat = { data: flatData, half: true, cells: [1, 1, 1], map: volume(flatData, 1, 1, 6, THREE.HalfFloatType), min: new THREE.Vector3(), inv: new THREE.Vector3(), deep: 1, level: 1 };

  // points a lit material at a room's lattice (a creature calls this as it walks from room to room)
  function move(material, roomId) {
    const u = material.userData.air, v = rooms.get(roomId) ?? flat;
    u.roomAir.value = v.map;
    u.roomAirMin.value.copy(v.min);
    u.roomAirInv.value.copy(v.inv);
    u.roomAirDeep.value = v.deep;
    u.roomAirLevel.value = v.level;
    material.userData.airRoom = rooms.has(roomId) ? roomId : null;
  }

  // makes a standard material take its soft light from a room's lattice
  function lit(material, roomId) {
    if (!material.userData.air) {
      const u = {
        roomAir: { value: null }, roomAirMin: { value: new THREE.Vector3() }, roomAirInv: { value: new THREE.Vector3() },
        roomAirDeep: { value: 1 }, roomAirLevel: { value: 1 },
      };
      material.userData.air = u;
      // a material may already carry a change of its own (a prop's wear): keep it, and keep its programs apart
      const own = Object.hasOwn(material, 'onBeforeCompile') ? material.onBeforeCompile : null;
      const ownKey = own && Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey() : '';
      material.onBeforeCompile = (shader, renderer) => {
        if (own) own(shader, renderer);
        Object.assign(shader.uniforms, u);
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vAirPos;')
          .replace('#include <project_vertex>', [
            '#include <project_vertex>',
            '{',
            '\tvec4 airPos = vec4( transformed, 1.0 );',
            '\t#ifdef USE_INSTANCING',
            '\t\tairPos = instanceMatrix * airPos;',
            '\t#endif',
            '\tvAirPos = ( modelMatrix * airPos ).xyz;',
            '}',
          ].join('\n'));
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\n' + GLSL)
          .replace('#include <lights_fragment_maps>', [
            '#if defined( RE_IndirectDiffuse )',
            '\tirradiance = roomAirLight( vAirPos, inverseTransformDirection( geometryNormal, viewMatrix ) );',
            '#endif',
            '#include <lights_fragment_maps>',
          ].join('\n'));
      };
      material.customProgramCacheKey = () => (ownKey ? `room-air+${ownKey}` : 'room-air');
      material.needsUpdate = true;
    }
    move(material, roomId);
    return material;
  }

  // The light of a room's air at one point, reckoned here as the shader reckons it at a pixel (GLSL above): 18 numbers,
  // the colour that falls on a face turned to +x, -x, +y, -y, +z, -z, with the room's level in it. For what cannot be
  // pointed at one room's lattice: the copies (world/copies.js), one mesh of which stands in many rooms.
  function at(roomId, x, y, z, out = new Float32Array(18)) {
    const v = rooms.get(roomId) ?? flat, [nx, ny, nz] = v.cells, d = v.data;
    const tz = Math.min(Math.max((z - v.min.z) * v.inv.z, 0.5 / nz), 1 - 0.5 / nz) * nz - 0.5;
    const tx = Math.min(Math.max((x - v.min.x) * v.inv.x * nx - 0.5, 0), nx - 1), ty = Math.min(Math.max((y - v.min.y) * v.inv.y * ny - 0.5, 0), ny - 1);
    const x0 = Math.floor(tx), y0 = Math.floor(ty), z0 = Math.min(Math.floor(tz), nz - 1), fx = tx - x0, fy = ty - y0, fz = tz - z0;
    const x1 = Math.min(x0 + 1, nx - 1), y1 = Math.min(y0 + 1, ny - 1), z1 = Math.min(z0 + 1, nz - 1);
    const get = v.half ? (i) => THREE.DataUtils.fromHalfFloat(d[i]) : (i) => d[i];
    for (let f = 0; f < 6; f++) {
      for (let c = 0; c < 3; c++) {
        const t = (xi, yi, zi) => get((((f * nz + zi) * ny + yi) * nx + xi) * 4 + c);
        const a = (t(x0, y0, z0) * (1 - fx) + t(x1, y0, z0) * fx) * (1 - fy) + (t(x0, y1, z0) * (1 - fx) + t(x1, y1, z0) * fx) * fy;
        const b = (t(x0, y0, z1) * (1 - fx) + t(x1, y0, z1) * fx) * (1 - fy) + (t(x0, y1, z1) * (1 - fx) + t(x1, y1, z1) * fx) * fy;
        out[f * 3 + c] = (a * (1 - fz) + b * fz) * v.level;
      }
    }
    return out;
  }

  loaded = { rooms, flat, lit, move, at };
  for (const [material, roomId] of WAITING.splice(0)) lit(material, roomId);
  return loaded;
}
