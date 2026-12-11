import * as THREE from 'three';

// Wear on a finished room's own surfaces. The look: old and used, no clean, new surface anywhere (kit/04-LOOK.md).
// Two tiling pictures made by pipeline/assets/grime.py are laid over a surface by where it stands in the room, not by
// its texture layout: along the wall and up it on upright faces, across the floor plan on level ones. So the marks
// know the room: dirt gathers above the skirting, runs come down from under the cornice and the dado rail and down
// the skylight wells, water stains with a tide line sit high on the walls and on the ceiling, the top coat flakes
// where damp gets in, dust lies on what faces up and along the foot of the walls on the floor, and hands leave a
// greasy band on the stone of a doorway. Whatever stands on the floor is kicked and mopped: a dark ragged band at the
// floor line with rub marks above it; dirty water has dripped down the faces of the pedestals. The pictures are laid
// at sizes that share no repeat with the scans.
// What the shader cannot work out from a point's place alone comes from the room's wear sheet, baked by the room
// builder on the light sheet's layout (pipeline/blender/room.py, --wear): how shut in a place is at short range
// (red), and the same spread over a hand's width (green). Dirt gathers there: a dark line in the crease itself
// (in corners, along the mouldings, under rails, round the foot of a pedestal) and a thinner band round it.
// Each part of a room says how much of each it takes (data/materials.json, "dirt"); look.wear.level scales them all,
// and 0 leaves the surfaces as the scans alone (to compare). look.wear.crease scales the dirt of the wear sheet alone.

const PARS = /* glsl */`
uniform sampler2D wearGrime;   // red: broad blotches. green: specks. blue: streaks that run down
uniform sampler2D wearMarks;   // red: hairline cracks. green: flakes. blue: scuffs
uniform vec4 wearRoom;         // metres above the floor: the skirting's top, the dado rail's foot, the cornice's foot, the ceiling
uniform vec4 wearBox;          // the room's floor from wall face to wall face: x0, z0, x1, z1
uniform vec4 wearA;            // how much: dirt at the foot, runs, uneven tone, specks
uniform vec4 wearB;            // how much: cracks, flakes, scuffs, water stains
uniform vec4 wearC;            // how much: dust on what faces up, hands, dust along the walls (floors), the film of age
uniform vec3 wearDirt;         // what the colour is multiplied by where dirt lies thickest
uniform sampler2D wearSheet;   // the room's wear sheet, on the light sheet's layout. red: how open a place is at short range; green: the same spread wide
uniform vec4 wearD;            // dirt where a place is shut in: how much, where the line in the crease is full, where the band round it is full, how strong the band is
uniform vec4 wearE;            // how much: kicked and mopped low down, drips down the faces, dust drifted round the foot of things on a floor, spare
varying vec3 vWearPos;
varying vec3 vWearNrm;
`;

const BODY = /* glsl */`
{
	vec3 wp = vWearPos;
	vec3 wn = normalize( vWearNrm );
	float h = wp.y;
	float upright = 1.0 - smoothstep( 0.5, 0.8, abs( wn.y ) );
	float faceUp = smoothstep( 0.5, 0.85, wn.y );
	// where the pictures are laid; each wall starts somewhere else on them, so two walls never match at a corner
	bool alongZ = abs( wn.x ) > abs( wn.z );
	float along = alongZ ? wp.z + sign( wn.x ) * 3.7 : wp.x + sign( wn.z ) * 9.1 + 5.3;
	vec2 q = upright > 0.5 ? vec2( along, h ) : wp.xz;
	vec3 gBroad = texture2D( wearGrime, q / 6.7 ).rgb;
	vec3 gMid = texture2D( wearGrime, q / 2.3 + vec2( 0.37, 0.61 ) ).rgb;
	float gate = texture2D( wearGrime, q / 11.3 + vec2( 0.70, 0.20 ) ).r;
	float pool = texture2D( wearGrime, q / 5.1 + vec2( 0.23, 0.47 ) ).r;
	float streak = texture2D( wearGrime, vec2( q.x / 2.9, q.y / 5.2 ) + vec2( 0.13, 0.0 ) ).b;
	vec3 mk = texture2D( wearMarks, q / 4.3 + vec2( 0.11, 0.29 ) ).rgb;
	float flakeT = texture2D( wearMarks, q / 7.9 + vec2( 0.53, 0.17 ) ).g;

	// uneven tone: broad lighter and darker patches
	float tone = ( gBroad.r - 0.5 ) * 0.65 + ( gMid.r - 0.5 ) * 0.35;

	// dirt low on the wall: thick on the skirting and just above it, ragged at its top
	float footTop = wearRoom.x + 0.22 + 1.5 * gMid.r * gBroad.r;
	float foot = upright * ( 1.0 - smoothstep( wearRoom.x - 0.12, footTop, h ) ) * ( 0.5 + 0.5 * gBroad.r );

	// runs: long ones under the cornice, short ones under the dado rail, and all down the skylight wells.
	// A strong run reaches further down than a faint one.
	float underC = wearRoom.z - h;
	float runC = step( 0.0, underC ) * ( 1.0 - smoothstep( 0.05, 0.35 + 3.4 * streak, underC ) );
	float underD = wearRoom.y - h;
	float runD = step( 0.0, underD ) * ( 1.0 - smoothstep( 0.02, 0.10 + 0.8 * streak, underD ) ) * 0.8;
	float runW = step( wearRoom.w + 0.02, h );
	float run = upright * smoothstep( 0.08, 0.6, streak ) * max( max( runC, runD ), runW );

	// water stains with a darker tide line at their edge: high on the walls, on the ceiling and in the wells
	float wet = max( 1.0 - upright, smoothstep( wearRoom.z - 2.4, wearRoom.z - 0.3, h ) );
	float stain = smoothstep( 0.70, 0.76, pool ) * wet;
	float tide = ( smoothstep( 0.665, 0.705, pool ) - smoothstep( 0.705, 0.76, pool ) ) * wet;

	// the top coat cracked and come away in ragged patches, in some stretches only, and mostly where damp gets in:
	// low down and under the cornice
	float damp = max( 1.0 - smoothstep( wearRoom.x, wearRoom.x + 1.3, h ), smoothstep( wearRoom.z - 1.6, wearRoom.z, h ) );
	float here = smoothstep( 0.46, 0.50, gate + 0.22 * damp );
	float flake = smoothstep( 0.35, 0.60, flakeT ) * here;
	float flakeRim = smoothstep( 0.06, 0.35, flakeT ) * ( 1.0 - smoothstep( 0.35, 0.75, flakeT ) ) * here;
	float crack = mk.r * smoothstep( 0.38, 0.46, gate + 0.10 * damp );

	// scuffs: trolleys, shoulders and shoes on the lower wall; anywhere on a floor
	float scuff = mk.b * mix( 1.0, smoothstep( 0.05, 0.3, h ) * ( 1.0 - smoothstep( 0.9, 1.6, h ) ), upright );
	float speck = gMid.g;

	// dust on whatever faces up, and thick along the foot of the walls on a floor
	float dust = faceUp * ( 0.55 + 0.45 * gMid.r );
	float wallGap = min( min( wp.x - wearBox.x, wearBox.z - wp.x ), min( wp.z - wearBox.y, wearBox.w - wp.z ) );
	float edge = faceUp * ( 1.0 - smoothstep( 0.03, 0.45 + 1.3 * gBroad.r, wallGap ) );

	// kicked and mopped: the lowest hand's width of whatever stands on the floor (a skirting, a pedestal, the stone
	// of a doorway). A dark, ragged band of old mop water at the floor line, the rub marks of the polisher and of
	// shoes lying level above it, and splashes
	// (read from a smaller, softer copy of the picture, or the band's top comes out as a fringe of spikes)
	float mopN = texture2D( wearGrime, vec2( along / 0.83, 0.37 + h * 0.5 ), 4.0 ).r;
	float mopTop = 0.012 + 0.16 * mopN * mopN;
	float mop = 1.0 - smoothstep( mopTop * 0.3, mopTop, h );
	float rub = texture2D( wearGrime, vec2( h / 0.55 + 0.21, along / 3.1 ) ).b;
	float low = 1.0 - smoothstep( 0.10, 0.38, h );
	float rubbed = max( smoothstep( 0.12, 0.6, rub ) * ( 0.35 + 0.65 * gMid.r ), min( 1.0, 4.0 * speck ) );
	float kick = upright * max( mop, low * ( 0.4 + 0.6 * rubbed ) );
	mop *= upright;

	// drips: dirty water has run down the faces from the ledge above, in some places far more than in others
	// (it comes down in bands from some stretches of the ledge and not from others; read softly, or it is wood grain)
	float dripS = texture2D( wearGrime, vec2( q.x / 2.9, q.y / 5.2 ) + vec2( 0.13, 0.0 ), 2.0 ).b;
	float dripBand = texture2D( wearGrime, vec2( along / 1.3 + 0.41, 0.71 ), 3.0 ).r;
	float drip = upright * smoothstep( 0.14, 0.6, dripS ) * smoothstep( 0.38, 0.72, dripBand );

	// hands: a greasy band at hand height
	float hand = upright * smoothstep( 0.75, 1.0, h ) * ( 1.0 - smoothstep( 1.4, 1.75, h ) ) * ( 0.5 + 0.5 * gMid.r );

	// dirt gathered where a place is shut in (the wear sheet): thick in the corner itself, ragged where it thins out,
	// and more of it in some stretches than in others
	#ifdef USE_LIGHTMAP
		vec2 shut = 1.0 - texture2D( wearSheet, vLightMapUv ).rg;
	#else
		vec2 shut = vec2( 0.0 );
	#endif
	float ragged = 0.45 + 0.9 * gMid.r + 0.5 * gBroad.r;
	float crease = max( smoothstep( 0.04, wearD.y, shut.r * ragged ), wearD.w * smoothstep( 0.04, wearD.z, shut.g * ragged ) );

	float dirt = 1.0 - ( 1.0 - foot * wearA.x ) * ( 1.0 - run * wearA.y ) * ( 1.0 - speck * wearA.w ) * ( 1.0 - scuff * wearB.z ) * ( 1.0 - hand * wearC.y ) * ( 1.0 - crease * wearD.x ) * ( 1.0 - kick * wearE.x ) * ( 1.0 - drip * wearE.y );
	vec3 c = diffuseColor.rgb;
	// the film of age: old paint yellowed and greyed all over, more in some stretches than others
	c *= mix( vec3( 1.0 ), vec3( 0.62, 0.55, 0.45 ), wearC.w * ( 0.45 + 0.55 * gBroad.r ) );
	c *= 1.0 + tone * wearA.z;
	c *= mix( vec3( 1.0 ), vec3( 0.78, 0.69, 0.55 ), stain * wearB.w ) * ( 1.0 - 0.4 * tide * wearB.w );
	c = mix( c, c * vec3( 0.60, 0.61, 0.63 ), flake * wearB.y );
	c *= 1.0 - 0.45 * flakeRim * wearB.y;
	c *= mix( vec3( 1.0 ), wearDirt, dirt );
	// old mop water at the floor line is darker and greyer than the dirt above it
	c *= mix( vec3( 1.0 ), vec3( 0.42, 0.43, 0.45 ), mop * wearE.x );
	c *= 1.0 - 0.8 * crack * wearB.x;
	// dust is pale and grey: it lifts a dark surface and dulls a bright one
	// and it drifts round the foot of whatever stands on a floor, where the mop does not reach (the wear sheet)
	float drift = faceUp * smoothstep( 0.03, wearD.z, shut.g * ragged );
	float lay = clamp( dust * wearC.x + edge * wearC.z + drift * wearE.z, 0.0, 1.0 );
	c = mix( c, vec3( 0.36, 0.34, 0.31 ), lay * 0.6 );
	diffuseColor.rgb = c;

	// dirt, bare plaster and dust are dull; the polish is uneven; grease shines a little
	roughnessFactor = mix( roughnessFactor, 1.0, clamp( dirt * 0.7 + flake * wearB.y + lay, 0.0, 1.0 ) );
	roughnessFactor = clamp( roughnessFactor + tone * wearA.z * 0.3, 0.04, 1.0 );
	roughnessFactor = mix( roughnessFactor, 0.4, hand * wearC.y * 0.5 );
}
`;

let pictures = null;
const sheets = new Map();
let blank = null;

// A room's wear sheet (data/rooms.json, "wear"). It holds amounts on the light sheet's layout; like the light sheet
// it is read without smaller copies, which would mix one piece of the layout with its neighbours.
export function loadWearSheet(url) {
  if (!sheets.has(url)) {
    sheets.set(url, new THREE.TextureLoader().loadAsync(url).then((t) => {
      t.colorSpace = THREE.NoColorSpace;
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.name = url.slice(url.lastIndexOf('/') + 1);
      return t;
    }));
  }
  return sheets.get(url);
}

// The two wear pictures (public/tex/grime). They hold amounts, not colours.
export function loadWear(base = './', aniso = 4) {
  if (!pictures) {
    const get = (name) => new THREE.TextureLoader().loadAsync(`${base}tex/grime/${name}_1k.png`).then((t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = aniso;
      t.name = `grime/${name}_1k`;
      return t;
    });
    pictures = Promise.all([get('grime'), get('marks')]);
  }
  return pictures;
}

// Gives a standard material the room's wear.
// dirt: the part's amounts (data/materials.json, "dirt"). room: the room's wear numbers (data/materials.json, "wear").
// level: look.wear.level. sheet: the room's wear sheet, or null (then nothing gathers in the corners).
// crease: how the wear sheet is read (look.wear: line, band, bandLevel).
// It keeps whatever shader change the material already carries.
export function worn(material, dirt, room, tint, level, [grime, marks], sheet = null, crease = {}) {
  if (!dirt || !room || !(level > 0) || !material.isMeshStandardMaterial) return material;
  const k = (name) => (dirt[name] ?? 0) * level;
  const u = {
    wearGrime: { value: grime }, wearMarks: { value: marks },
    wearRoom: { value: new THREE.Vector4(room.skirt, room.dado, room.cornice, room.ceil) },
    wearBox: { value: new THREE.Vector4(...room.box) },
    wearA: { value: new THREE.Vector4(k('foot'), k('run'), k('tone'), k('speck')) },
    wearB: { value: new THREE.Vector4(k('crack'), k('flake'), k('scuff'), k('stain')) },
    wearC: { value: new THREE.Vector4(k('dust'), k('hand'), k('edge'), k('age')) },
    wearDirt: { value: new THREE.Vector3(...tint) },
    wearSheet: { value: sheet ?? (blank ??= new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1)) },
    wearD: { value: new THREE.Vector4(sheet ? k('crease') : 0, crease.line ?? 0.28, crease.band ?? 0.38, crease.bandLevel ?? 0.85) },
    wearE: { value: new THREE.Vector4(k('kick'), k('drip'), sheet ? k('drift') : 0, 0) },
  };
  material.userData.wearing = u;
  const own = Object.hasOwn(material, 'onBeforeCompile') ? material.onBeforeCompile : null;
  const ownKey = own && Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey() : '';
  material.onBeforeCompile = (shader, renderer) => {
    if (own) own(shader, renderer);
    for (const [text, where] of [[shader.vertexShader, '#include <common>'], [shader.vertexShader, '#include <project_vertex>'],
      [shader.fragmentShader, '#include <common>'], [shader.fragmentShader, '#include <roughnessmap_fragment>']]) {
      if (!text.includes(where)) throw new Error(`the room's wear found no place in the shader of ${material.name}: missing "${where}"`);
    }
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWearPos;\nvarying vec3 vWearNrm;')
      .replace('#include <project_vertex>', [
        '#include <project_vertex>',
        '{',
        '\tvec4 wearPos = vec4( transformed, 1.0 );',
        '\tvec3 wearNrm = objectNormal;',
        '\t#ifdef USE_INSTANCING',
        '\t\twearPos = instanceMatrix * wearPos;',
        '\t\twearNrm = mat3( instanceMatrix ) * wearNrm;',
        '\t#endif',
        '\tvWearPos = ( modelMatrix * wearPos ).xyz;',
        '\tvWearNrm = mat3( modelMatrix ) * wearNrm;',
        '}',
      ].join('\n'));
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + PARS)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + BODY);
  };
  material.customProgramCacheKey = () => (ownKey ? `room-wear+${ownKey}` : 'room-wear');
  material.needsUpdate = true;
  return material;
}
