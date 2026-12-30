import * as THREE from 'three';
import { at } from './random.js';
import { GRADE_GLSL, TORCH_PROFILE_GLSL } from './look.js';
import { installCounts } from './counts.js';
import { setPlay } from './play.js';
import { setUnseen, watchUnseen } from '../world/visible.js';
import { lightCopies, setCopies, setSmall } from '../world/props.js';
import { setJoined, watchJoined, joinedShadows } from '../world/joined.js';

// The drawing path. Three settings share it:
//   direct  the scene straight to the screen, graded inside each material (Quest)
//   post    the scene into a floating-point picture, then air, glow, grade and grain (computer play)
//   film    post, but every frame is the average of many slightly shifted samples:
//           clean edges, soft shadows from a light with a real size, smooth light in the air
// Nothing here reads a clock or Math.random: a frame is a pure function of (view, frame number).

const tri = new THREE.BufferGeometry();
tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const mat = (fragmentShader, uniforms, extra = {}) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

// Light in the air. For each pixel: walk from the eye to the surface, and at each stop ask how much of the
// flashlight and of the moon reaches that point (through their shadow maps). Returns the light scattered
// toward the eye in rgb and how much of the surface still shows through in a.
const AIR = /* glsl */`
  precision highp float;
  precision highp sampler2DShadow;
  uniform sampler2D tDepth;
  uniform mat4 uInvProj, uCamWorld;
  uniform vec3 uCamPos;
  uniform float uSeed, uDensity, uMaxDist;
  uniform vec3 uAmbient;
  uniform vec3 uTPos, uTDir, uTColor; uniform float uTConeCos, uTPenCos, uTTan, uTDist, uTSoft2, uTOn; uniform mat4 uTShadowM; uniform sampler2DShadow tTShadow;
  uniform vec3 uMDir, uMColor, uMSideA, uMSideB; uniform float uMOn, uMSoft; uniform mat4 uMShadowM; uniform sampler2DShadow tMShadow;
  varying vec2 vUv;
  ${TORCH_PROFILE_GLSL}
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  // dust scatters mostly forward, a little back toward the lamp, and a little every way
  float phase(float c) {
    float g = 0.72, g2 = g * g;
    float fwd = (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5);
    float b = -0.35, b2 = b * b;
    float back = (1.0 - b2) / pow(1.0 + b2 - 2.0 * b * c, 1.5);
    return (0.7 * fwd + 0.3 * back) * 0.0795775;
  }
  float lit(sampler2DShadow map, mat4 m, vec3 p) {
    vec4 s = m * vec4(p, 1.0);
    s.xyz /= s.w;
    if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0 || s.z < 0.0) return 0.0;
    return texture(map, vec3(s.xy, s.z - 0.0004));
  }
  void main() {
    float d = texture2D(tDepth, vUv).x;
    vec4 v = uInvProj * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec3 wp = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz;
    vec3 ray = wp - uCamPos;
    float dist = length(ray);
    vec3 rd = ray / max(dist, 1e-5);
    float tMax = min(dist, uMaxDist);
    float j = fract(ign(gl_FragCoord.xy) + uSeed * 0.61803398875);
    vec3 sum = vec3(0.0);

    #if TORCH_STEPS > 0
    if (uTOn > 0.5) {
      // stops are placed by angle as seen from the lamp, so they crowd where the light is strongest
      float delta = dot(uTPos - uCamPos, rd);
      float D = max(length(uCamPos + rd * delta - uTPos), 1e-3);
      float a0 = atan(-delta, D), a1 = atan(tMax - delta, D);
      for (int i = 0; i < TORCH_STEPS; i++) {
        float u = (float(i) + fract(j + float(i) * 0.7548776662)) / float(TORCH_STEPS);
        float tl = D * tan(mix(a0, a1, u));
        float t = delta + tl;
        float pdf = D / ((a1 - a0) * (D * D + tl * tl));
        vec3 p = uCamPos + rd * t;
        vec3 L = p - uTPos; float ld = length(L); vec3 ln = L / max(ld, 1e-4);
        float c = dot(ln, uTDir);
        float cone = smoothstep(uTConeCos, uTPenCos, c);
        if (cone <= 0.0) continue;
        // the lamp's own fall-off (look.torch.soft), so the air close to the lamp is lit no more strongly than a
        // surface there; never less than 0.2: the lamp has a face, not a point, and there is no spike of light at the glass
        float fall = 1.0 / (ld * ld + uTSoft2);
        fall *= pow(clamp(1.0 - pow(ld / uTDist, 4.0), 0.0, 1.0), 2.0);
        float r = sqrt(max(1.0 - c * c, 0.0)) / max(c, 1e-3) / uTTan;
        float sh = lit(tTShadow, uTShadowM, p);
        float tr = exp(-uDensity * (t + ld));
        sum += uTColor * (torchProfile(r) * cone * fall * sh * tr * phase(dot(ln, -rd)) / pdf);
      }
      sum *= uDensity / float(TORCH_STEPS);
    }
    #endif

    #if MOON_STEPS > 0
    if (uMOn > 0.5) {
      vec3 m = vec3(0.0);
      float ph = phase(dot(uMDir, -rd));
      float dt = tMax / float(MOON_STEPS);
      // The edge of a moon shaft is soft (look.air.moonSoft, metres): each stop asks the shadow map at a point moved
      // a little sideways, across the moon's direction, inside a disc of that radius. With a hard edge, an eye that
      // stands in the plane of a shaft's side sees that plane as one dead-straight line from the top of the picture
      // to the bottom, lit air on one side and none on the other (fault F5).
      float ja = fract(ign(gl_FragCoord.xy + 37.0) + uSeed * 0.7548776662);
      float jr = fract(ign(gl_FragCoord.yx + 91.0) + uSeed * 0.5698402910);
      for (int i = 0; i < MOON_STEPS; i++) {
        float t = (float(i) + fract(j + 0.37 + float(i) * 0.5698402910)) * dt;
        vec3 p = uCamPos + rd * t;
        if (uMSoft > 0.0) {
          float a = 6.28318531 * fract(ja + float(i) * 0.61803398875);
          float rr = uMSoft * sqrt(fract(jr + float(i) * 0.7548776662));
          p += (uMSideA * cos(a) + uMSideB * sin(a)) * rr;
        }
        m += lit(tMShadow, uMShadowM, p) * exp(-uDensity * t);
      }
      sum += uMColor * m * (ph * dt * uDensity);
    }
    #endif

    float through = exp(-uDensity * tMax);
    sum += uAmbient * (1.0 - through);
    gl_FragColor = vec4(sum, through);
  }`;

// adds one sample to the running picture
const ADD = /* glsl */`
  uniform sampler2D tScene, tAir; uniform float uWeight, uAirOn; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tScene, vUv).rgb;
    if (uAirOn > 0.5) { vec4 a = texture2D(tAir, vUv); c = c * a.a + a.rgb; }
    gl_FragColor = vec4(min(c, vec3(64.0)) * uWeight, 1.0);
  }`;

const DOWN = /* glsl */`
  uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
  vec3 s(float x, float y) { return texture2D(tSrc, vUv + vec2(x, y) * uTexel).rgb; }
  void main() {
    vec3 o = s(0.0, 0.0) * 0.125
      + (s(-2.0, -2.0) + s(2.0, -2.0) + s(-2.0, 2.0) + s(2.0, 2.0)) * 0.03125
      + (s(0.0, -2.0) + s(-2.0, 0.0) + s(2.0, 0.0) + s(0.0, 2.0)) * 0.0625
      + (s(-1.0, -1.0) + s(1.0, -1.0) + s(-1.0, 1.0) + s(1.0, 1.0)) * 0.125;
    gl_FragColor = vec4(o, 1.0);
  }`;

const UP = /* glsl */`
  uniform sampler2D tLow, tHigh; uniform vec2 uTexel; varying vec2 vUv;
  vec3 s(float x, float y) { return texture2D(tLow, vUv + vec2(x, y) * uTexel).rgb; }
  void main() {
    vec3 o = s(0.0, 0.0) * 4.0 + (s(-1.0, 0.0) + s(1.0, 0.0) + s(0.0, -1.0) + s(0.0, 1.0)) * 2.0
      + s(-1.0, -1.0) + s(1.0, -1.0) + s(-1.0, 1.0) + s(1.0, 1.0);
    gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + o * 0.0625, 1.0);
  }`;

// glow, lens fall-off, the grade, grain, then the screen's colour space
const FINAL = /* glsl */`
  precision highp float;
  uniform sampler2D tPic, tGlow; uniform vec2 uRes;
  uniform float uGlow, uGlowNorm, uExposure, uVignette, uGrain, uGrainHold, uFrame, uFringe;
  varying vec2 vUv;
  ${GRADE_GLSL}
  float h13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  vec3 pic(vec2 uv) { return mix(texture2D(tPic, uv).rgb, texture2D(tGlow, uv).rgb * uGlowNorm, uGlow); }
  void main() {
    vec2 q = vUv - 0.5;
    float r2 = dot(q * vec2(uRes.x / uRes.y, 1.0), q * vec2(uRes.x / uRes.y, 1.0));
    vec3 c;
    if (uFringe > 0.0) {
      vec2 o = q * r2 * uFringe;
      c = vec3(pic(vUv + o).r, pic(vUv).g, pic(vUv - o).b);
    } else c = pic(vUv);
    float fall = 1.0 / (1.0 + uVignette * r2); c *= fall * fall;
    c = hvGrade(c * uExposure);
    // grain: strongest in the mid-darks, gone in pure white; one pattern per frame
    float y = dot(c, vec3(0.2126, 0.7152, 0.0722));
    vec3 n = vec3(h13(vec3(gl_FragCoord.xy, uFrame)), h13(vec3(gl_FragCoord.yx + 17.0, uFrame + 3.0)), h13(vec3(gl_FragCoord.xy + 41.0, uFrame + 7.0)));
    float lum = (n.x + n.y + n.z) / 3.0 - 0.5;
    vec3 g = (vec3(lum) * 0.8 + (n - 0.5) * 0.2) * uGrain * (0.35 + 0.65 * sqrt(clamp(y, 0.0, 1.0))) * (1.0 - smoothstep(0.7, 1.0, y));
    // a setting that names grainHold (tiers.<setting>.draw.grainHold): the grain moves no pixel by more than that share of
    // its own light, up or down. Without it the grain in the darkest parts is larger than the light there and takes
    // pixels to 0, 0, 0 (MEASURED Dec 14, 2026, the Loading dock on the desktop setting); never fully black is the rule.
    // The same up as down, so the grain adds no light and takes none. 0: the grain as it always was (the Film setting).
    if (uGrainHold > 0.0) { vec3 most = max(c, 0.0) * uGrainHold; g = clamp(g, -most, most); }
    c += g;
    c = max(c, 0.0);
    c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
    c += (h13(vec3(gl_FragCoord.xy + 7.0, uFrame + 11.0)) - 0.5) / 255.0;
    gl_FragColor = vec4(c, 1.0);
  }`;

// the pipeline the page made, for the Play settings' own files in src/core/ (pace.js)
export const made = { pipeline: null };
// tests only (tools/measure.mjs --through): __play.bare(true) leaves out what spreads one thing's light over the pixels
// beside it (the air, the glow, the fringe), so that two pictures differ only where a thing itself is drawn
const TEST = { bare: false };
(globalThis.__play ??= {}).bare = (on) => (TEST.bare = !!on);

export function makePipeline(renderer) {
  const cam = new THREE.Camera();
  const quad = new THREE.Mesh(tri, null);
  quad.frustumCulled = false;
  let W = 0, H = 0, draw = null, look = null;
  let sceneRT = null, airRT = null, accRT = null, glow = [];
  let air = null;
  const add = mat(ADD, { tScene: { value: null }, tAir: { value: null }, uWeight: { value: 1 }, uAirOn: { value: 1 } }, { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });
  const down = mat(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
  const up = mat(UP, { tLow: { value: null }, tHigh: { value: null }, uTexel: { value: new THREE.Vector2() } });
  const fin = mat(FINAL, { tPic: { value: null }, tGlow: { value: null }, uRes: { value: new THREE.Vector2() }, uGlow: { value: 0.05 }, uGlowNorm: { value: 1 }, uExposure: { value: 1 }, uVignette: { value: 0.3 }, uGrain: { value: 0.03 }, uGrainHold: { value: 0 }, uFrame: { value: 0 }, uFringe: { value: 0 } });

  // what a frame costs, in counts (counts.js): read through renderer.counts(), drawn by nothing
  const counts = installCounts(renderer);
  // A Play setting that names shadowCopies draws every shadow map from the light copies of the casts (world/props.js):
  // a cast's shadow costs a seventh of the triangles and falls in the same place. The Film setting does not name it.
  const maps = renderer.shadowMap, drawMaps = maps.render;
  maps.render = function (lights, scene, camera) {
    const copies = !!draw?.shadowCopies;
    if (copies) lightCopies(true);
    joinedShadows(true);   // a setting that names `join`: one mesh casts for all the parts of a body (world/joined.js)
    try { return drawMaps.call(this, lights, scene, camera); } finally { joinedShadows(false); if (copies) lightCopies(false); }
  };
  // A setting that names `dither` (tiers.quest.draw.dither) has three.js's own dither switched on in every solid material
  // it draws. The Quest setting draws straight to the screen with no grain over it, so a slow fall of light (the
  // flashlight's beam on a wall) shows each step of 1 in 255 as a clean line; the dither moves each pixel by at most half
  // a step, up or down by a fixed pattern of the pixel's place, and the lines go. Nothing random, nothing timed.
  // It is switched here, at the one place every thing passes on its way to being drawn, so that a material made later
  // by anyone (a creature, a night thing) gets it too, and so that a page that changes setting takes it off again.
  // See-through materials are left alone: one that only adds light would be lifted by the half step it cannot go down.
  // The Film setting and the desktop setting do not name it and nothing of theirs is touched.
  const dithered = new WeakSet(), drawThing = renderer.renderBufferDirect;
  function dither(material) {
    const want = draw?.dither === true && !material.transparent && !material.isMeshDepthMaterial && !material.isMeshDistanceMaterial;
    if (want ? material.dithering !== true : dithered.has(material)) {
      if (want) dithered.add(material); else dithered.delete(material);
      material.dithering = want; material.needsUpdate = true;
    }
  }
  renderer.renderBufferDirect = function (cam, sc, geometry, material, object, group) {
    dither(material);
    return drawThing.call(this, cam, sc, geometry, material, object, group);
  };
  let last = null;
  renderer.counts = () => counts.read(last?.scene, { targets: [sceneRT, airRT, accRT, ...glow.flat()], lights: Object.values(last?.lights ?? {}) });

  function pass(m, target) { quad.material = m; renderer.setRenderTarget(target); renderer.render(quad, cam); counts.screenPass(); }
  function free() { for (const t of [sceneRT, airRT, accRT, ...glow.flat()]) t?.dispose(); sceneRT = airRT = accRT = null; glow = []; }

  function build() {
    free();
    if (!draw || draw.path === 'direct' || !W) return;
    const film = draw.samples > 1;
    const opts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    sceneRT = new THREE.WebGLRenderTarget(W, H, { ...opts, depthBuffer: true, samples: film ? 0 : (draw.msaa ?? 0), depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType) });
    sceneRT.depthTexture.minFilter = sceneRT.depthTexture.magFilter = THREE.NearestFilter;
    airRT = new THREE.WebGLRenderTarget(W, H, opts);
    accRT = new THREE.WebGLRenderTarget(W, H, { ...opts, type: film ? THREE.FloatType : THREE.HalfFloatType });
    let w = W, h = H;
    for (let i = 0; i < 7; i++) {
      w = Math.max(1, w >> 1); h = Math.max(1, h >> 1);
      glow.push([new THREE.WebGLRenderTarget(w, h, opts), new THREE.WebGLRenderTarget(w, h, opts)]);
      if (Math.min(w, h) <= 4) break;
    }
    // A change of drawing size replaces the targets, not the light shafts'
    // shader. setAir binds the new depth texture on the next picture.
    const torchSteps = draw.airTorchSteps ?? 12, moonSteps = draw.airMoonSteps ?? 12;
    if (air && air.defines.TORCH_STEPS === torchSteps && air.defines.MOON_STEPS === moonSteps) return;
    air?.dispose();
    air = mat(AIR, {
      tDepth: { value: null }, uInvProj: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() }, uCamPos: { value: new THREE.Vector3() },
      uSeed: { value: 0 }, uDensity: { value: 0.03 }, uMaxDist: { value: 60 }, uAmbient: { value: new THREE.Color() },
      uTPos: { value: new THREE.Vector3() }, uTDir: { value: new THREE.Vector3() }, uTColor: { value: new THREE.Color() }, uTConeCos: { value: 0 }, uTPenCos: { value: 0 }, uTTan: { value: 1 }, uTDist: { value: 40 }, uTSoft2: { value: 0.2 }, uTOn: { value: 0 }, uTShadowM: { value: new THREE.Matrix4() }, tTShadow: { value: null },
      uMDir: { value: new THREE.Vector3() }, uMColor: { value: new THREE.Color() }, uMSideA: { value: new THREE.Vector3() }, uMSideB: { value: new THREE.Vector3() }, uMSoft: { value: 0 }, uMOn: { value: 0 }, uMShadowM: { value: new THREE.Matrix4() }, tMShadow: { value: null },
    }, { defines: { TORCH_STEPS: torchSteps, MOON_STEPS: moonSteps } });
  }

  const _d = new THREE.Vector3(), _u = new THREE.Vector3(), _r = new THREE.Vector3(), _home = new THREE.Vector3();

  // lights: { torch, moon }  three.js lights, either may be missing or off
  function setAir(camera, lights, seed) {
    const u = air.uniforms, { torch, moon } = lights;
    u.tDepth.value = sceneRT.depthTexture;
    u.uInvProj.value.copy(camera.projectionMatrixInverse);
    u.uCamWorld.value.copy(camera.matrixWorld);
    u.uCamPos.value.setFromMatrixPosition(camera.matrixWorld);
    u.uSeed.value = seed;
    u.uDensity.value = look.air.density;
    u.uAmbient.value.setRGB(...look.air.ambient);
    const tOn = !!(torch && torch.visible && torch.shadow.map?.depthTexture);
    u.uTOn.value = tOn ? 1 : 0;
    if (tOn) {
      u.uTPos.value.setFromMatrixPosition(torch.matrixWorld);
      u.uTDir.value.setFromMatrixPosition(torch.target.matrixWorld).sub(u.uTPos.value).normalize();
      u.uTColor.value.copy(torch.color).multiplyScalar(torch.intensity * (look.air.torchGain ?? 1));
      u.uTSoft2.value = Math.max(0.2, (look.torch.soft ?? 0) ** 2);
      u.uTConeCos.value = Math.cos(torch.angle);
      u.uTPenCos.value = Math.cos(torch.angle * (1 - torch.penumbra));
      u.uTTan.value = Math.tan(torch.angle);
      u.uTDist.value = torch.distance || 1e4;
      u.uTShadowM.value.copy(torch.shadow.matrix);
      u.tTShadow.value = torch.shadow.map.depthTexture;
    }
    const mOn = !!(moon && moon.visible && moon.shadow.map?.depthTexture);
    u.uMOn.value = mOn ? 1 : 0;
    if (mOn) {
      u.uMDir.value.setFromMatrixPosition(moon.target.matrixWorld).sub(_d.setFromMatrixPosition(moon.matrixWorld)).normalize();
      u.uMColor.value.copy(moon.color).multiplyScalar(moon.intensity * (look.air.moonGain ?? 1));
      // two directions across the moon's own, for the soft edge of its shafts
      u.uMSideA.value.crossVectors(u.uMDir.value, Math.abs(u.uMDir.value.y) < 0.9 ? _u.set(0, 1, 0) : _u.set(1, 0, 0)).normalize();
      u.uMSideB.value.crossVectors(u.uMDir.value, u.uMSideA.value).normalize();
      u.uMSoft.value = Math.max(0, look.air.moonSoft ?? 0);
      u.uMShadowM.value.copy(moon.shadow.matrix);
      u.tMShadow.value = moon.shadow.map.depthTexture;
    }
  }

  return (made.pipeline = {
    get path() { return draw?.path ?? 'direct'; },
    get draws() { return draw; },                 // the setting's `draw` entry now in force
    get samples() { return draw?.samples ?? 1; },
    configure(d, l) {
      draw = d; look = l;
      setPlay(d);   // the Play settings' floor light and creature glow (play.js); the Film setting names neither
      setCopies(d);   // a setting that names lightCopies shows the casts' light copies where both were loaded (world/props.js)
      setSmall(d);    // the Play settings: the smallest bodies of the night cast no shadow (world/props.js, R351)
      setUnseen(d);   // the Play settings leave out what is behind walls (world/visible.js); the Film setting does not
      setJoined(d);   // the Play settings join the parts of a body where the picture stays the same (world/joined.js)
      build();
    },
    setSize(w, h) { if (w !== W || h !== H) { W = w; H = h; build(); } },

    // compileAsync bypasses renderBufferDirect. Set the same dither before
    // it asks for programs, not a second set of programs on the first draw.
    async compile(scene, camera, target = draw.path === 'direct' ? null : sceneRT, root = scene) {
      if (root === scene) {
        watchUnseen(scene);
        watchJoined(scene);
      }
      if (draw.dither) root.traverse(({ material }) => {
        if (Array.isArray(material)) material.forEach(dither);
        else if (material) dither(material);
      });
      // Select the same output encoding as the draw. Only the synchronous
      // submission reads the target. Do not hold it across a resize.
      const previous = renderer.getRenderTarget();
      let submitted, stop;
      const interrupted = new Promise(resolve => { stop = resolve; });
      renderer.domElement.addEventListener('webglcontextlost', stop);
      try {
        try {
          renderer.setRenderTarget(target);
          // A subtree uses the museum's lights and fog without compiling
          // every material in the museum a second time.
          submitted = renderer.compileAsync(root, camera, scene);
        } finally {
          renderer.setRenderTarget(previous);
        }
        await Promise.race([submitted, interrupted]);
      } finally {
        renderer.domElement.removeEventListener('webglcontextlost', stop);
      }
    },

    // frame: the frame number (seeds the grain and the sample pattern); lights: { torch, moon }
    render(scene, camera, lights, frame = 0, opts = {}) { try { this.draw(scene, camera, lights, frame, opts); } finally { counts.end(); } },
    draw(scene, camera, lights, frame = 0, opts = {}) {
      counts.begin();   // before the reset: it notes what was drawn since the last frame by something else (counts.js)
      renderer.info.reset();
      last = { scene, lights };
      watchUnseen(scene);
      watchJoined(scene);   // after watchUnseen: it joins what is left
      if (!draw || draw.path === 'direct') {
        renderer.setRenderTarget(null);
        renderer.clear();
        renderer.render(scene, camera);
        counts.scenePass();
        return;
      }
      const S = Math.max(1, opts.samples ?? draw.samples ?? 1);
      const key = (frame | 0) + 1;
      const torch = lights.torch;
      if (torch) _home.copy(torch.position);
      for (let s = 0; s < S; s++) {
        if (S > 1) {
          // each sample: a new place inside the pixel, and a new point on the face of the lamp
          const rx = at(0x51ed27, key, 1), ry = at(0x51ed27, key, 2);
          const jx = (halton(s + 1, 2) + rx) % 1 - 0.5, jy = (halton(s + 1, 3) + ry) % 1 - 0.5;
          camera.setViewOffset(W, H, jx, jy, W, H);
          if (torch && torch.visible && look.torch.lensRadius > 0) {
            const a = ((halton(s + 1, 5) + at(0x51ed27, key, 3)) % 1) * Math.PI * 2, rr = Math.sqrt((halton(s + 1, 7) + at(0x51ed27, key, 4)) % 1) * look.torch.lensRadius;
            _d.copy(torch.target.position).sub(_home).normalize();
            _r.crossVectors(_d, _u.set(0, 1, 0)).normalize();
            _u.crossVectors(_r, _d);
            torch.position.copy(_home).addScaledVector(_r, Math.cos(a) * rr).addScaledVector(_u, Math.sin(a) * rr);
            torch.updateMatrixWorld(true);
          }
        }
        renderer.setRenderTarget(sceneRT);
        renderer.setClearColor(0x000000, 1);
        renderer.clear();
        renderer.render(scene, camera);
        counts.scenePass();
        const airOn = !opts.plain && !TEST.bare && look.air.density > 0 && (draw.airTorchSteps > 0 || draw.airMoonSteps > 0);
        if (airOn) {
          setAir(camera, lights, key * 13 + s);
          pass(air, airRT);
        }
        add.uniforms.tScene.value = sceneRT.texture;
        add.uniforms.tAir.value = airRT.texture;
        add.uniforms.uAirOn.value = airOn ? 1 : 0;
        add.uniforms.uWeight.value = 1 / S;
        renderer.setRenderTarget(accRT);
        if (s === 0) { renderer.setClearColor(0x000000, 1); renderer.clear(); }
        pass(add, accRT);
      }
      if (S > 1) {
        camera.clearViewOffset();
        if (torch) { torch.position.copy(_home); torch.updateMatrixWorld(true); }
      }

      // glow: shrink the picture step by step, then grow it back, adding each size
      let src = accRT;
      for (let i = 0; i < glow.length; i++) {
        down.uniforms.tSrc.value = src.texture;
        down.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
        pass(down, glow[i][0]);
        src = glow[i][0];
      }
      let low = glow[glow.length - 1][0];
      for (let i = glow.length - 2; i >= 0; i--) {
        up.uniforms.tLow.value = low.texture;
        up.uniforms.tHigh.value = glow[i][0].texture;
        up.uniforms.uTexel.value.set(1 / low.width, 1 / low.height);
        pass(up, glow[i][1]);
        low = glow[i][1];
      }
      const f = fin.uniforms;
      f.tPic.value = accRT.texture; f.tGlow.value = low.texture; f.uRes.value.set(W, H);
      f.uGlow.value = TEST.bare ? 0 : look.glow; f.uGlowNorm.value = 1 / glow.length; f.uExposure.value = look.exposure;
      f.uVignette.value = look.vignette; f.uGrain.value = look.grain; f.uGrainHold.value = draw.grainHold ?? 0; f.uFringe.value = TEST.bare ? 0 : look.fringe ?? 0; f.uFrame.value = (key % 4096) + 0.5;
      pass(fin, null);
    },
    dispose() { free(); air?.dispose(); },
  });
}
