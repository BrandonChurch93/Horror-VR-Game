import * as THREE from 'three';

// The night has many unshadowed, local lights. Expanding the entire physical
// lighting calculation once per lamp in every shader is expensive even when
// every lamp is off. WebGL 2 can index the structs directly. Only samplers
// (point shadows) need three's original constant-index path. Leave it intact
// for those lights and for capture. Same attenuation, order and room mask.
export function installPlayLightLoop() {
  const chunk = THREE.ShaderChunk.lights_fragment_begin;
  if (chunk.includes('HV_ROOM_LIGHTS')) return;
  const loop = /#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_POINT_LIGHTS; i \+\+ \) \{[\s\S]*?#pragma unroll_loop_end/;
  const old = chunk.match(loop)?.[0];
  const direct = old?.match(/RE_Direct\( [^;]+;/)?.[0];
  if (!direct) throw new Error('The point light loop in three has changed');
  THREE.ShaderChunk.lights_fragment_begin = chunk.replace(loop, `
    #if NUM_POINT_LIGHT_SHADOWS == 0
      for ( int k = 0; k < NUM_POINT_LIGHTS; k ++ ) {
        #ifdef HV_ROOM_LIGHTS
          if ( ( ( vPlayOwn >> k ) & 1 ) == 0 ) continue;
        #endif
        if ( pointLights[ k ].color == vec3( 0.0 ) ) continue;
        getPointLightInfo( pointLights[ k ], geometryPosition, directLight );
        if ( directLight.visible ) { ${direct} }
      }
    #else
      ${old}
    #endif`);
}

// Keep two spot slots in the play renderer. Toggling a beam or waking the
// Lamplighter must not change the shader of every surface in the museum.
// Only the renderer sees the dark slots: the mist, air, tablet logic, XR
// checks and catch spill still read the real flashlight switch.
export function keepPlayLights(scene, torch, lantern) {
  const dark = new THREE.SpotLight(0x000000, 0);
  dark.name = 'sleeping lantern';
  dark.visible = false;
  lantern.parent.add(dark);
  const before = scene.onBeforeRender, after = scene.onAfterRender;
  const stack = [];
  scene.onBeforeRender = function (...args) {
    before.apply(this, args);
    stack.push({ dark: dark.visible, visible: torch.visible, power: torch.intensity, update: torch.shadow.autoUpdate });
    dark.visible = !lantern.visible;
    if (!torch.visible) {
      torch.visible = true;
      torch.intensity = 0;
      // A new tier may not yet have a depth texture. Allocate once; do not
      // keep drawing the shadow of the extinguished flashlight.
      torch.shadow.autoUpdate = !torch.shadow.map;
    }
  };
  scene.onAfterRender = function (...args) {
    const saved = stack.pop();
    dark.visible = saved.dark;
    torch.visible = saved.visible;
    torch.intensity = saved.power;
    torch.shadow.autoUpdate = saved.update;
    after.apply(this, args);
  };
}

// What the Play settings (quest, desktop) add to a frame so that a player's eyes can always see: the look says
// "Never fully black. A low blue floor of light keeps every silhouette readable, so a creature in view can always be seen".
//   floorLight     a low light from everywhere on the grey-box rooms' surfaces, which have no baked light of their own
//                  and are near black with the flashlight off. The court is left alone: its light is its bake. A room
//                  of the rough pass has a bake too, but a room with no window bakes near black, so there the floor
//                  light stands under the bake: each surface takes the larger of the two, colour by colour.
//   creatureGlow   a little light on the edges of a creature's body, so that its shape reads against what is behind it
//                  in the dark without the body itself being made bright.
// Both are numbers of a setting (config/showcase.json, tiers.<setting>.draw). The Film setting names neither: the two
// colours below are then black, each shader adds nothing, and the picture is the one it was.
// The drawing path sets them (pipeline.configure); a material takes one with floorLit() or readable().

export const PLAY = {
  floor: { value: new THREE.Color(0, 0, 0) },
  glow: { value: new THREE.Color(0, 0, 0) },
  edge: { value: new THREE.Vector2(0.12, 2) },   // [share of a box face, from its border in, that glows; sharpness of the rim on anything rounded]
};

// { level, tint }: tint is a colour as written in the look ('#8fa6c8'), level multiplies it; no entry is black
const tinted = (c, v) => { if (v && v.level > 0) c.set(v.tint).multiplyScalar(v.level); else c.setRGB(0, 0, 0); };

// draw: the setting's draw numbers
export function setPlay(draw) {
  tinted(PLAY.floor.value, draw?.floorLight);
  tinted(PLAY.glow.value, draw?.creatureGlow);
  PLAY.edge.value.set(draw?.creatureGlow?.edge ?? 0.12, draw?.creatureGlow?.rim ?? 2);
  return PLAY;
}

// adds lines to a standard material's shader, keeping any change the material already carries and its programs apart
function add(material, key, change) {
  if (material.userData[key]) return material;
  material.userData[key] = true;
  const own = Object.hasOwn(material, 'onBeforeCompile') ? material.onBeforeCompile : null;
  const ownKey = Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey : null;
  material.onBeforeCompile = (shader, renderer) => {
    if (own) own(shader, renderer);
    change(shader);
  };
  material.customProgramCacheKey = () => key + (ownKey ? '+' + ownKey.call(material) : '');
  material.needsUpdate = true;
  return material;
}
const swap = (src, from, to) => {
  if (!src.includes(from)) throw new Error('the Play settings\' light does not fit this version of three: missing "' + from + '"');
  return src.replace(from, to);
};

// A grey-box surface: the floor light reaches it from everywhere, a little more from above than from below.
// under: the surface has baked light (a rough room): the floor light is not added to the bake, it is the least the
// surface gets. Where the bake is brighter the bake stands as it is, so a moonlit room keeps its own light and dark.
export function floorLit(material, { under = false } = {}) {
  if (under) {
    return add(material, 'playFloorUnder', (shader) => {
      shader.uniforms.uPlayFloor = PLAY.floor;
      shader.fragmentShader = swap(swap(shader.fragmentShader, '#include <common>', '#include <common>\nuniform vec3 uPlayFloor;'),
        '#include <lights_fragment_maps>', [
          '#include <lights_fragment_maps>',
          '#if defined( RE_IndirectDiffuse )',
          '\tirradiance = max( irradiance, uPlayFloor * ( 0.75 + 0.25 * inverseTransformDirection( geometryNormal, viewMatrix ).y ) );',
          '#endif',
        ].join('\n'));
    });
  }
  return add(material, 'playFloor', (shader) => {
    shader.uniforms.uPlayFloor = PLAY.floor;
    shader.fragmentShader = swap(swap(shader.fragmentShader, '#include <common>', '#include <common>\nuniform vec3 uPlayFloor;'),
      '#include <lights_fragment_maps>', [
        '#if defined( RE_IndirectDiffuse )',
        '\tirradiance += uPlayFloor * ( 0.75 + 0.25 * inverseTransformDirection( geometryNormal, viewMatrix ).y );',
        '#endif',
        '#include <lights_fragment_maps>',
      ].join('\n'));
  });
}

// The grey-box's stand-in lights (world/greybox.js: one under each window, one at each glowing thing) cast no shadow and
// shine through walls. On a grey-box room that is all the light there is; on a room with real walls and a bake it is
// a fault: the corridor's window lit a strip of the Armour hall's floor through the wall between them (MEASURED Dec 12:
// that part of the still 21.0 of 255 in the mean and 218 at most with the light, 10.3 and 18.7 without).
// So a surface of a rough room takes a stand-in light only when the light stands inside that room.
//   A stand-in light is known in the shader by its fall-off: under STAND_IN_DECAY (the night's lamps, beacon and strobe
//   fall off by 2 and are left alone). world/greybox.js makes them and checks its own numbers against this one.
//   rects: the room's rectangles on the map, [x0, z0, x1, z1] each; two at most are read (no room has more).
//   windows: false for a room whose baked light holds the night sky through its own outside windows (data/rooms.json,
//   `outside_windows`), with the moon's own light drawn live through them. The stand-in light under such a window
//   (they fall off by less than STAND_IN_WINDOW; a glowing thing's stand-in by more) would be that window's light a
//   second time, so the room does not take it. MEASURED Dec 12 with the corridor folded, from its west end looking
//   east, flashlight off: mean luma 54.4 of 255 and 92.9 % of the picture over 16 with the stand-in light of the
//   window 0.3 m from the eye, 13.6 and 14.6 % without (the lead's finding on the corridor's status picture).
export const STAND_IN_DECAY = 1.9, STAND_IN_WINDOW = 1.7;
//   each: the room is not one for the whole material but written at every corner of the mesh (world/joined.js: the
//   small panes of several rooms drawn as one mesh). The mesh then carries `playOwn0` and `playOwn1` (the room's two
//   rectangles) and `playOwnWindows` (1 or 0) at each corner, and `rects` and `windows` are not read. The test and
//   everything after it are the same lines, so a pane is lit as it was on its room's own material.
export function ownStandIns(material, rects, { windows = true, each = false } = {}) {
  if (!each && rects.length > 2) throw new Error('a room of more than two rectangles: core/play.js reads two');
  const own = each ? null : { value: [0, 1].map((k) => new THREE.Vector4(...(rects[k] ?? [0, 0, 0, 0]))) };
  // `windows` is a number handed to the program (uPlayOwnWindows, 1 or 0) and not two programs: a room with outside
  // windows and one without then share every program of a surface (request 3b of mail 230 of the lead: MEASURED Dec 14
  // on the Quest setting, 27 of 381 programs at ready were the second of such a pair). The test is the same one.
  const takes = `( ( ${each ? 'playOwnWindows' : 'uPlayOwnWindows'} > 0.5 || pointLights[ k ].decay >= ${STAND_IN_WINDOW.toFixed(2)} ) && playOwn( pointLights[ k ].position ) )`;
  // what a mesh of several rooms' panes reads to write the same at each corner (world/joined.js)
  if (!each) material.userData.playOwn = { rects: [0, 1].map((k) => [...(rects[k] ?? [0, 0, 0, 0])]), windows: !!windows };
  const takesWindows = { value: windows ? 1 : 0 };
  return add(material, each ? 'playOwnStandInsEach' : 'playOwnStandIns', (shader) => {
    if (!each) { shader.uniforms.uPlayOwn = own; shader.uniforms.uPlayOwnWindows = takesWindows; }
    // Which point lights this room takes does not depend on the pixel, so it is worked out once for each corner of a
    // triangle and handed on whole (flat), a bit for each light. Before, every pixel of a rough room worked it out
    // again for every light (14 point lights in a night's scene): MEASURED Dec 12 on this machine's software drawing,
    // 640x360, the Quest setting, 13 rooms, two runs before and one after: 302 and 298 ms a picture before and 214
    // after at the Great Hall's arch, 783 and 794 before and 705 after across the court, 402 and 405 and 318 down
    // the corridor, 470 and 459 and 337 in Storage; the same pictures byte for byte at 24 views.
    // One bit a light: more than 31 point lights in a scene stops the program with these words, not with a wrong picture.
    const pars = [
      ...(each ? ['attribute vec4 playOwn0;', 'attribute vec4 playOwn1;', 'attribute float playOwnWindows;', 'vec4 uPlayOwn[ 2 ];'] : ['uniform vec4 uPlayOwn[ 2 ];', 'uniform float uPlayOwnWindows;']),
      '// at: a light\'s place as the eye sees it; is that place inside this room?',
      'bool playOwn( vec3 at ) {',
      '\tvec3 w = ( vec4( at, 0.0 ) * viewMatrix ).xyz + cameraPosition;',
      '\treturn ( w.x > uPlayOwn[ 0 ].x && w.z > uPlayOwn[ 0 ].y && w.x < uPlayOwn[ 0 ].z && w.z < uPlayOwn[ 0 ].w )',
      '\t\t|| ( w.x > uPlayOwn[ 1 ].x && w.z > uPlayOwn[ 1 ].y && w.x < uPlayOwn[ 1 ].z && w.z < uPlayOwn[ 1 ].w );',
      '}',
    ];
    shader.vertexShader = swap(swap(shader.vertexShader, '#include <common>', [
      '#include <common>',
      'flat varying int vPlayOwn;',
      '#if NUM_POINT_LIGHTS > 31',
      '#error a rough room knows its stand-in lights by one bit each: more than 31 point lights (core/play.js, ownStandIns)',
      '#endif',
      '#if NUM_POINT_LIGHTS > 0',
      'struct PointLight { vec3 position; vec3 color; float distance; float decay; };',
      'uniform PointLight pointLights[ NUM_POINT_LIGHTS ];',
      ...pars,
      '#endif',
    ].join('\n')), '#include <project_vertex>', [
      '#include <project_vertex>',
      'vPlayOwn = 0;',
      '#if NUM_POINT_LIGHTS > 0',
      ...(each ? ['uPlayOwn[ 0 ] = playOwn0; uPlayOwn[ 1 ] = playOwn1;'] : []),
      `for ( int k = 0; k < NUM_POINT_LIGHTS; k ++ ) if ( pointLights[ k ].decay >= ${STAND_IN_DECAY.toFixed(2)} || ${takes} ) vPlayOwn |= ( 1 << k );`,
      '#endif',
    ].join('\n'));
    shader.fragmentShader = swap(swap(shader.fragmentShader, '#include <common>', [
      '#include <common>',
      '#define HV_ROOM_LIGHTS',
      'flat varying int vPlayOwn;',
    ].join('\n')), '#include <lights_fragment_begin>', swap(THREE.ShaderChunk.lights_fragment_begin,
      'getPointLightInfo( pointLight, geometryPosition, directLight );', [
        'getPointLightInfo( pointLight, geometryPosition, directLight );',
        '\t\tdirectLight.color *= float( ( vPlayOwn >> UNROLLED_LOOP_INDEX ) & 1 );',
      ].join('\n')));
  });
}

// A creature's body takes the setting's glow on its edges only, so that its shape reads against a dark wall (the edges are
// lighter than the wall) and against a lit one (its faces stay as dark as the room leaves them); the body is never made
// bright. Give it the creature's root (every standard material under it is changed) or one material.
//   a box part: a line along the border of each face, `edge` of the face wide (a box has no rounded edge to catch a rim
//   light); a part too thin on the screen to show a line takes that share of the glow and no more;
//   anything else (a ball, a modelled creature): a rim where the surface turns away from the eye, sharper with `rim`.
export function readable(thing) {
  if (thing?.isObject3D) {
    thing.traverse((o) => { if (o.isMesh && o.material?.isMeshStandardMaterial) glowing(o.material, o.geometry?.type === 'BoxGeometry'); });
    return thing;
  }
  return glowing(thing, false);
}
function glowing(material, faces) {
  return add(material, faces ? 'playGlowFaces' : 'playGlowRim', (shader) => {
    shader.uniforms.uPlayGlow = PLAY.glow;
    shader.uniforms.uPlayEdge = PLAY.edge;
    if (faces) {
      shader.vertexShader = swap(swap(shader.vertexShader, '#include <common>', '#include <common>\nvarying vec2 vPlayUv;'),
        '#include <begin_vertex>', '#include <begin_vertex>\n\tvPlayUv = uv;');
    }
    shader.fragmentShader = swap(swap(shader.fragmentShader, '#include <common>', '#include <common>\nuniform vec3 uPlayGlow;\nuniform vec2 uPlayEdge;' + (faces ? '\nvarying vec2 vPlayUv;' : '')),
      '#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (faces ? [
        '\t{',
        '\t\tvec2 playD = min( vPlayUv, 1.0 - vPlayUv );                                        // share of the face to its border',
        '\t\tvec2 playLine = clamp( ( uPlayEdge.x - playD ) / max( fwidth( vPlayUv ), vec2( 1e-6 ) ) + 0.5, 0.0, 1.0 );   // a part thinner than a pixel takes its share of the line, so it never fills',
        '\t\ttotalEmissiveRadiance += uPlayGlow * max( playLine.x, playLine.y );',
        '\t}',
      ] : [
        '\ttotalEmissiveRadiance += uPlayGlow * pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), uPlayEdge.y );',
      ]).join('\n'));
  });
}
