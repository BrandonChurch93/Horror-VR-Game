import * as THREE from 'three';

// The one grade every setting shares, and the shape of the flashlight's beam.
// The numbers that go with them are in config/showcase.json under "look".

// A filmic shoulder with a soft toe; bright colours fall toward white instead of clipping;
// shadows lean a little blue and never reach pure black, highlights lean a little warm.
export const GRADE_GLSL = /* glsl */`
  vec3 hvCurve(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  vec3 hvGrade(vec3 c) {
    c = max(c, 0.0);
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    vec3 byChannel = hvCurve(c);
    vec3 byLight = c * (hvCurve(vec3(l)).x / max(l, 1e-5));
    vec3 o = clamp(mix(byLight, byChannel, 0.65), 0.0, 1.0);
    float y = dot(o, vec3(0.2126, 0.7152, 0.0722));
    o += (1.0 - smoothstep(0.0, 0.3, y)) * vec3(0.0006, 0.0016, 0.0042);
    o *= mix(vec3(1.0), vec3(1.035, 1.0, 0.95), smoothstep(0.35, 1.0, y));
    return clamp(o, 0.0, 1.0);
  }`;

// r is 0 on the beam's axis and 1 at the edge of the cone. A hot centre, a dim wide spill,
// and the faint ring an old reflector throws.
const HOT_W = 0.3, SPILL = 0.1, RING = 0.035, RING_R = 0.64, RING_W = 0.05;
export function torchProfile(r) {
  return SPILL * (1 - 0.3 * r * r) + Math.exp(-(r * r) / (HOT_W * HOT_W)) + RING * Math.exp(-((r - RING_R) ** 2) / (RING_W * RING_W));
}
export const TORCH_PROFILE_GLSL = /* glsl */`
  float torchProfile(float r) {
    return ${SPILL} * (1.0 - 0.3 * r * r) + exp(-(r * r) / ${(HOT_W * HOT_W).toFixed(5)}) + ${RING} * exp(-((r - ${RING_R}) * (r - ${RING_R})) / ${(RING_W * RING_W).toFixed(5)});
  }`;

// The same shape as a picture the spotlight shines through, with the small flaws of a real lens:
// a slightly off-centre hot spot and faint streaks. Made from a fixed seed, so it never changes.
export function makeTorchCookie(rand, size = 256) {
  const data = new Uint16Array(size * size * 4);
  const ox = (rand() - 0.5) * 0.03, oy = (rand() - 0.5) * 0.03;
  const streaks = Array.from({ length: 7 }, () => ({ a: rand() * Math.PI * 2, w: 0.05 + rand() * 0.12, g: 0.03 + rand() * 0.05 }));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x + 0.5) / size * 2 - 1, v = (y + 0.5) / size * 2 - 1;
    const r = Math.hypot(u, v), rh = Math.hypot(u - ox, v - oy), ang = Math.atan2(v, u);
    let f = SPILL * (1 - 0.3 * r * r) + Math.exp(-(rh * rh) / (HOT_W * HOT_W)) + RING * Math.exp(-((r - RING_R) ** 2) / (RING_W * RING_W));
    let s = 0;
    for (const k of streaks) { let d = Math.abs(ang - k.a); d = Math.min(d, Math.PI * 2 - d); s += k.g * Math.exp(-(d * d) / (k.w * k.w)); }
    f *= 1 + (s - 0.08) * Math.min(1, r * 2.2);
    const h = THREE.DataUtils.toHalfFloat(Math.max(0, f));
    const i = (y * size + x) * 4;
    data[i] = data[i + 1] = data[i + 2] = h; data[i + 3] = THREE.DataUtils.toHalfFloat(1);
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.HalfFloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.colorSpace = THREE.NoColorSpace;
  t.needsUpdate = true;
  return t;
}

// A flashlight is a lamp in a reflector, not a point: close to, its light gathers more slowly than one over the
// distance squared, so a pale thing two metres off is not burnt white while the far wall stays lit. A spot light whose
// decay is above 2 carries the square of its softening distance (metres) in the part above 2, and its strength is
// candela / (d * d + soft * soft). A spot light with decay 2 is drawn exactly as three draws it.
const LAMP_GLSL = /* glsl */ `
float hvSpotFalloff( const in float d, const in float cutoff, const in float decay ) {
	if ( decay <= 2.0 ) return getDistanceAttenuation( d, cutoff, decay );
	float f = 1.0 / ( d * d + ( decay - 2.0 ) );
	#ifdef HV_SLEEVE
		// The forearm can cross the near plane of the flashlight projection
		// at the end of a wrist turn. Fade in past that plane and its bias
		// so the cloth never catches a patch of unfiltered light.
		f *= smoothstep( 0.115, 0.18, d );
	#endif
	if ( cutoff > 0.0 ) f *= pow2( saturate( 1.0 - pow4( d / cutoff ) ) );
	return f;
}

// The short repair fills stand out in the aisle so they light the controls.
// A glove can pass through the source. Treat it as a broad emitter on the
// hands and torch only, retaining the original cutoff and colour.
float hvPointFalloff( const in float d, const in float cutoff, const in float decay ) {
	#ifdef HV_HANDHELD
		if ( cutoff > 0.0 && cutoff <= 1.25 && decay == 2.0 ) {
			return pow2( saturate( 1.0 - pow4( d / cutoff ) ) ) / ( d * d + 0.8 * 0.8 );
		}
	#endif
	return getDistanceAttenuation( d, cutoff, decay );
}
`;
let lampPatched = false;
export function installLampFalloff() {
  if (lampPatched) return;
  const line = 'light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );';
  const point = 'light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );';
  const before = 'float getSpotAttenuation(';
  const src = THREE.ShaderChunk.lights_pars_begin;
  if (!src.includes(line) || !src.includes(point) || !src.includes(before)) throw new Error('lamp fall-off: the light lines of three r187 were not found');
  THREE.ShaderChunk.lights_pars_begin = src
    .replace(before, LAMP_GLSL + before)
    .replace(point, point.replace('getDistanceAttenuation', 'hvPointFalloff'))
    .replace(line, 'light.color *= hvSpotFalloff( lightDistance, spotLight.distance, spotLight.decay );');
  lampPatched = true;
}
export const lampDecay = (soft) => 2 + Math.max(0, soft ?? 0) ** 2;

// The Quest draws straight to the screen, so the same grade is put inside every material there.
let patched = false;
export function installGrade() {
  if (patched) return;
  patched = true;
  THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
    'vec3 CustomToneMapping( vec3 color ) { return color; }',
    GRADE_GLSL + '\nvec3 CustomToneMapping( vec3 color ) { return hvGrade( color * toneMappingExposure ); }',
  );
}
