import * as THREE from 'three';
import MATS from '../../data/materials.json';

// The surface of a plaster cast (the scanned sculptures, data/statues.json).
// Each cast has three maps of its own, baked from its full scan and painted by pipeline/casts/paint.py:
//   albedo  aged plaster with its grime, dust, stains, chips, seam lines
//   normal  the relief of the full scan, in the model's own axes (an object-space normal map: no tangents, and the
//           same map serves a lighter model of the same cast)
//   orm     red: how open each point is at arm's length (the room's soft light reads it as occlusion);
//           green: roughness; blue: how open it is at a finger's width (the creases)
// and one material, so no two casts share a sheet. The numbers are the `cast` surface of data/materials.json (`own`).
//
// What is particular to plaster here, and why:
//   chalk       a rough, powdery surface does not darken toward its edge as a smooth one does when the lamp is beside
//               the eye. three's rough-diffuse term (diffuseRoughness) is used for it. The old cast had a thin dark
//               outline all round it in the flashlight (fault M21): that was the smooth-surface fall-off.
//   cavity      a lamp's light is dimmed in creases too fine for the lamp's shadow map to see.
//   bounce      white plaster in a lamp's beam lights its own shadowed parts. A share of the flashlight's light at a
//               point, before the shadow is taken, comes back as soft light where the point faces the lamp or nearly
//               so. The black holes in John the Baptist (fault F11) were the flashlight's own shadows with nothing
//               at all in them.
//   shadowBias  the flashlight's shadow is looked up 2 cm off the surface along the normal (main.js, for flat walls).
//               A cast's fingers are thinner than that, so the shadows on it broke into jagged pieces. A cast scales
//               that offset down for itself.

const loader = new THREE.TextureLoader();

async function sheet(url, colour, aniso) {
  const t = await loader.loadAsync(url);
  t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.anisotropy = aniso;
  return t;
}

function swap(text, what, by) {
  if (!text.includes(what)) throw new Error(`the cast surface expected "${what}" in three's shader and did not find it`);
  return text.replace(what, by);
}

// entry: the cast's entry in data/statues.json (it lists the maps). res: '2k' for the film, '1k' for the Play settings.
export async function castSurface(id, entry, { base = './', res = '1k', aniso = 4 } = {}) {
  const s = MATS.props.cast.own;
  const set = entry.maps[res] ?? entry.maps['1k'];
  const [albedo, normal, orm] = await Promise.all([
    sheet(base + set.albedo.file, true, aniso), sheet(base + set.normal.file, false, aniso), sheet(base + set.orm.file, false, aniso),
  ]);
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(s.tint ?? '#ffffff'), map: albedo,
    normalMap: normal, normalMapType: THREE.ObjectSpaceNormalMap,
    aoMap: orm, aoMapIntensity: s.occlusion ?? 1, roughnessMap: orm, roughness: 1, metalness: 0,
    diffuseRoughness: s.chalk ?? 1, specularIntensity: s.specular ?? 1,
  });
  const u = { castCavity: { value: s.cavity ?? 0 }, castBounce: { value: s.bounce ?? 0 }, castWrap: { value: s.bounceWrap ?? 0.5 }, castShadowBias: { value: s.shadowBias ?? 1 } };
  m.userData.cast = u;
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u);
    shader.vertexShader = swap(shader.vertexShader, '#include <common>', '#include <common>\nuniform float castShadowBias;');
    shader.vertexShader = swap(shader.vertexShader, '#include <shadowmap_vertex>',
      swap(THREE.ShaderChunk.shadowmap_vertex, 'spotLightShadows[ i ].shadowNormalBias', '( spotLightShadows[ i ].shadowNormalBias * castShadowBias )'));
    let lights = THREE.ShaderChunk.lights_fragment_begin;
    lights = swap(lights, 'spotLightShadow = spotLightShadows[ i ];', [
      'castLamp += directLight.color * saturate( ( dot( geometryNormal, directLight.direction ) + castWrap ) / ( 1.0 + castWrap ) );',
      '\t\tspotLightShadow = spotLightShadows[ i ];',
    ].join('\n'));
    shader.fragmentShader = swap(shader.fragmentShader, '#include <common>', '#include <common>\nuniform float castCavity;\nuniform float castBounce;\nuniform float castWrap;');
    shader.fragmentShader = swap(shader.fragmentShader, '#include <lights_fragment_begin>', [
      'vec3 castLamp = vec3( 0.0 );',
      lights,
      '#ifdef USE_AOMAP',
      '\tfloat castOpen = mix( 1.0, texture2D( aoMap, vAoMapUv ).b, castCavity );',
      '\treflectedLight.directDiffuse *= castOpen;',
      '\treflectedLight.directSpecular *= castOpen;',
      '#endif',
      'reflectedLight.indirectDiffuse += castBounce * castLamp * BRDF_Lambert( material.diffuseContribution );',
    ].join('\n'));
  };
  m.customProgramCacheKey = () => 'cast';
  m.name = `cast_${id}`;
  return m;
}
