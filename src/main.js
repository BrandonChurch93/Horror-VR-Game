import * as THREE from 'three';
import './game/title.css';
import SHOW from '../config/showcase.json';
import RULES from '../config/rules.json';
import MAP from '../data/map.json';
import ROOMS from '../data/rooms.json';
import PROPS from '../data/props.json';
import STATUES from '../data/statues.json';
import freeUrl from '../data/free.u8?url';
import navUrl from '../data/nav.json?url';
import sightUrl from '../data/sight.u8?url';
import { Random } from './core/random.js';
import { Clock, BODY_PER_RULE } from './core/time.js';
import { makeRenderer, glFacts, lightDesktop, desktopRatio } from './core/renderer.js';
import { buildGreybox, buildStandIns } from './world/greybox.js';
import { loadRooms, roomsOf } from './world/rooms.js';
import { loadTexture } from './world/texture.js';
import { loadAir } from './world/air.js';
import { fetchPropFiles, loadProps } from './world/props.js';
import { makeMirror } from './world/mirror.js';
import { buildDust } from './world/dust.js';
import { makeFloorMist } from './world/mist.js';
import { makeGame } from './game/game.js';
import { loadRulesWorld } from './game/session.js';
import { installXR } from './xr/index.js'; // HOOK
import { TAKES, spotTake } from './film/takes.js';
import { installInterface } from './capture/interface.js';
import { makePipeline } from './core/pipeline.js';
import { installPlayLightLoop, keepPlayLights } from './core/play.js';
import { paintStage } from './core/loading.js';
import { installGrade, installLampFalloff, lampDecay, makeTorchCookie } from './core/look.js';
import { attachSound } from './audio/index.js'; // HOOK
import { startPlay } from './core/start.js'; // HOOK

const params = new URLSearchParams(location.search);
const MODES = ['live', 'capture', 'autopilot', 'probe', 'bot'];
const mode = MODES.includes(params.get('mode')) ? params.get('mode') : 'live';
const capture = mode === 'capture';
const seed = Number(params.get('seed') ?? SHOW.seed) >>> 0;
const note = document.getElementById('note');
const canvas = document.getElementById('view');

const LOOK = structuredClone(SHOW.look);
// ?look.exposure=1.4 and the like: try a number without editing the config (the address then says what was drawn)
for (const [k, v] of params) if (k.startsWith('look.')) {
  const path = k.slice(5).split('.'); let o = LOOK;
  for (const p of path.slice(0, -1)) o = o[p];
  o[path.at(-1)] = v.includes(',') ? v.split(',').map(Number) : Number.isNaN(Number(v)) ? v : Number(v);
}
const noAir = params.get('air') === '0';
// The first setting (R36). The address may name it (?tier=); capture mode draws the film; Meta's own browser, which is the browser
// of a Quest headset, starts on `quest`, so that the models and reflection pictures loaded below are the ones the headset draws;
// live desktops with limited graphics can also use the direct path, without changing how the player controls the game.
const inMetaBrowser = !capture && /OculusBrowser|\bQuest\b/i.test(globalThis.navigator?.userAgent ?? '');
const requestedTier = SHOW.tiers[params.get('tier')] ? params.get('tier') : capture ? 'film' : inMetaBrowser && SHOW.tiers.quest ? 'quest' : 'desktop';
installGrade();
installLampFalloff();
if (!capture && requestedTier !== 'film') installPlayLightLoop();
const random = new Random(seed);
const clock = new Clock();
const renderer = makeRenderer(canvas, { capture, antialias: SHOW.tiers[requestedTier].draw.path === 'direct' });
const compact = lightDesktop(renderer, mode, params, inMetaBrowser);
const firstTier = compact ? 'quest' : requestedTier;
const pipeline = makePipeline(renderer);
const scene = new THREE.Scene();
scene.background = null;
const directFog = new THREE.FogExp2(0x04060a, 0.018); // only where the air is not drawn (Quest)
const camera = new THREE.PerspectiveCamera(70, 16 / 9, 0.05, 140);
camera.rotation.order = 'YXZ';
scene.add(camera);

// ?rooms=0 shows the plain grey-box everywhere (a check; finished rooms are on by default)
// (from the Play settings) a room of the rough pass stands in only on a setting that says so; the Film setting does not
// (R80: kept as the Play settings builder wrote it; it has to stand here, before the grey-box and the rooms are built)
const finished = params.get('rooms') === '0' ? {} : roomsOf(ROOMS, SHOW.tiers[firstTier].draw);
// the scanned sculptures stand with the loose props; a pedestal whose statue has come loses its block figure
const scans = params.get('props') === '0' ? {} : Object.fromEntries(Object.entries(STATUES).filter(([, p]) => p.place.every((at) => finished[at.room])));
const world = buildGreybox(MAP, {
  finished: Object.keys(finished), built: Object.values(finished).flatMap((r) => r.built ?? []),
  scanned: Object.values(scans).flatMap((p) => p.place.map((at) => at.code)),
});
scene.add(world.group);
let built = null; // the finished rooms, loaded in boot()
const standIns = buildStandIns(MAP);
scene.add(standIns);
// For judged pictures (kit/REQUESTS.md R2). creatures=0 leaves every creature stand-in out of the scene.
// stand=<kind>@x,z (several, split by ;) stands the named stand-in on the floor at that map point and nowhere else: the ones
// not named are left out too. A third number turns it (degrees, 0 faces north). Kinds: statue, lamplighter, listener.
// Without these words nothing here changes.
let standError = null;
{
  const kindOf = (name) => (name === 'lamp' ? 'lamplighter' : name);
  const all = Object.fromEntries(standIns.children.map((o) => [kindOf(o.name), o])), used = new Set();
  const roomAt = (x, z) => MAP.rooms.find((r) => r.rects.some(([x0, z0, x1, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1))?.id;
  if (params.get('creatures') === '0' || params.has('stand')) standIns.clear();
  for (const part of (params.get('stand') ?? '').split(';').filter(Boolean)) {
    const [kind, at] = part.split('@'), [x, z, turn] = (at ?? '').split(',').map(Number), first = all[kindOf(kind)];
    if (!first || !Number.isFinite(x) || !Number.isFinite(z)) { standError = `stand=${part} is not <kind>@x,z with a kind of ${Object.keys(all).join(', ')}`; continue; }
    let o = first;
    if (used.has(first)) { o = first.clone(); o.material = first.material.clone(); }   // the same kind a second time: one more of it
    used.add(first);
    o.position.set(x, 0, z); o.rotation.y = ((turn || 0) * Math.PI) / 180;
    o.userData.room = roomAt(x, z) ?? o.userData.room;                                  // it takes its soft light from the room it stands in
    if (!o.parent) standIns.add(o);
  }
}
let air = null; // the baked light in the air of the finished rooms, loaded in boot()
let props = null; // the loose props of the finished rooms, loaded in boot()
let mirror = null; // the reflection picture of each finished room, drawn in boot()
const hemi = new THREE.HemisphereLight(LOOK.fill.sky, LOOK.fill.ground, LOOK.fill.level);
scene.add(hemi);

// the flashlight: in the right hand, a little below and beside the eyes
const torch = new THREE.SpotLight(LOOK.torch.color, LOOK.torch.candela, LOOK.torch.reach, LOOK.torch.angle, LOOK.torch.penumbra, lampDecay(LOOK.torch.soft));
torch.castShadow = true;
torch.map = makeTorchCookie(random.fresh('torch lens'));
torch.shadow.bias = -0.0004;
torch.shadow.normalBias = 0.02;
torch.shadow.radius = LOOK.torch.shadowRadius;
torch.shadow.camera.near = 0.08;
torch.shadow.camera.far = LOOK.torch.reach;
scene.add(torch, torch.target);

// the moon: one light for the whole building, through the skylights and the glass roof
const moon = new THREE.DirectionalLight(LOOK.moon.color, LOOK.moon.lux);
const moonDir = new THREE.Vector3(...LOOK.moon.dir).normalize();
moon.castShadow = true;
moon.shadow.autoUpdate = false;
moon.shadow.bias = -0.0005;
moon.shadow.normalBias = 0.03;
moon.shadow.radius = 2;
scene.add(moon, moon.target);
// The moon's shadow map covers the whole building, so no room seen through a doorway is ever lit by mistake.
// It is drawn once and kept; it is drawn again only when something that moves stands in the moonlight.
function fitMoon(rect, top) {
  const [x0, z0, x1, z1] = rect ?? [0, 0, MAP.W, MAP.H];
  moon.target.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
  moon.position.copy(moon.target.position).addScaledVector(moonDir, -60);
  moon.updateMatrixWorld(true); moon.target.updateMatrixWorld(true);
  const half = Math.hypot(x1 - x0, z1 - z0) / 2 + (top ?? 12) * 0.35 + 1;
  const c = moon.shadow.camera;
  c.left = -half; c.right = half; c.top = half; c.bottom = -half; c.near = 20; c.far = 75;
  c.updateProjectionMatrix();
  moon.shadow.needsUpdate = true;
}
fitMoon(null);
const lights = { torch, moon };
let dust = null;
// Keep the climate alarm's floor mist in the Play scene before warm-up.
// mistNext waits for the flashlight pose of the picture being drawn.
let mist = null, mistNext = null;

let tierName = null, tier = null, take = null, format = { width: 1280, height: 720 }, samplesOverride = null;
const _dir = new THREE.Vector3(), _off = new THREE.Vector3(), _e = new THREE.Euler(0, 0, 0, 'YXZ');

function setTier(name) {
  if (!SHOW.tiers[name]) throw new Error('no such setting: ' + name);
  tierName = name; tier = SHOW.tiers[name];
  if (name === 'film') { mistNext = null; mist?.frame({ on: false, t: 0, since: 0 }); }   // R452: off at the switch itself, before any picture of the Film setting
  else if (!capture && mode !== 'autopilot') mist ??= makeFloorMist({ scene, map: MAP, look: SHOW.look });
  const d = tier.draw;
  torch.shadow.mapSize.set(d.shadowSize, d.shadowSize);
  if (torch.shadow.map) { torch.shadow.map.dispose(); torch.shadow.map = null; }
  moon.shadow.mapSize.set(d.moonShadowSize, d.moonShadowSize);
  if (moon.shadow.map) { moon.shadow.map.dispose(); moon.shadow.map = null; }
  moon.shadow.needsUpdate = true;
  pipeline.configure(d, LOOK);
  const direct = d.path === 'direct';
  scene.fog = direct ? directFog : null;
  renderer.toneMapping = direct ? THREE.CustomToneMapping : THREE.NoToneMapping;
  renderer.toneMappingExposure = LOOK.exposure;
  if (dust) { scene.remove(dust); dust.geometry.dispose(); dust.material.dispose(); }
  dust = buildDust(random, d.dust, { x0: 0, x1: MAP.W, z0: 0, z1: MAP.H, h: 4 });
  scene.add(dust);
  setFormat(format);
  return name;
}

function setFormat(f) {
  format = { width: Math.round(f.width), height: Math.round(f.height) };
  const ratio = capture ? 1 : Math.min(window.devicePixelRatio || 1, 2) * (tier?.draw.pixelRatio ?? 1);
  const pr = compact && tierName === 'quest' && !renderer.xr.isPresenting ? desktopRatio(format.width, format.height, ratio) : ratio;
  renderer.setPixelRatio(pr);
  renderer.setSize(format.width, format.height, capture);
  if (!capture) { canvas.style.width = '100vw'; canvas.style.height = '100vh'; }
  camera.aspect = format.width / format.height;
  camera.updateProjectionMatrix();
  pipeline.setSize(Math.round(format.width * pr), Math.round(format.height * pr));
  if (dust) dust.material.uniforms.uPx.value = format.height * pr;
  return format;
}

// the game's stand-ins' word for the flashlight's spill at a catch; none in a capture
let catchSpill = null;
// the game's word on where the flashlight is drawn while the player is in a hiding spot (R99); none in a capture
let flashlightOut = null;
// everything the picture needs for one instant
function applyView(v) {
  camera.position.set(v.pos[0], v.pos[1], v.pos[2]);
  camera.rotation.set(v.pitch, v.yaw, 0);
  if (camera.fov !== v.fov) { camera.fov = v.fov; camera.updateProjectionMatrix(); }
  camera.updateMatrixWorld(true);
  if (v.torch.pos) {
    // a flashlight carried by someone the camera is watching
    torch.position.set(v.torch.pos[0], v.torch.pos[1], v.torch.pos[2]);
    _dir.set(v.torch.aim[0], v.torch.aim[1], v.torch.aim[2]).sub(torch.position).normalize();
  } else {
    _off.set(0.22, -0.2, -0.1).applyQuaternion(camera.quaternion);
    torch.position.copy(camera.position).add(_off);
    _e.set(v.pitch + v.torch.pitch, v.yaw + v.torch.yaw, 0);
    _dir.set(0, 0, -1).applyEuler(_e);
  }
  flashlightOut?.(torch.position);        // R99: inside a hiding spot it is drawn just outside the furniture (src/game/game.js)
  torch.target.position.copy(torch.position).addScaledVector(_dir, 10);
  torch.updateMatrixWorld(true);
  torch.target.updateMatrixWorld(true);
  torch.visible = !!v.torch.on;
  // Always start from the lamp's rated output, including the first frame after a catch.
  torch.intensity = LOOK.torch.candela * (catchSpill?.(torch.visible) ?? 1);
  if (mistNext) { mist.frame(mistNext); mistNext = null; }   // R452: the mist of this picture, now that its flashlight is placed
  if (dust) {
    const u = dust.material.uniforms;
    u.uTime.value = v.t; u.uTorchPos.value.copy(torch.position); u.uTorchDir.value.copy(_dir); u.uOn.value = v.torch.on ? 1 : 0;
    u.uCone.value = Math.cos(torch.angle);
  }
}

// test-only switches a take may set: hide named parts, lift the fill light, drop the fog
function setFlags(f) {
  const hide = f?.hide ?? [];
  for (const o of world.group.children) o.visible = !hide.includes(o.name);
  if (built) for (const room of built.group.children) for (const o of room.children) o.visible = !hide.includes(o.userData.flag);
  if (dust) dust.visible = !hide.includes('dust');
  hemi.intensity = LOOK.fill.level + (f?.lift ?? 0);
  hemi.color.set(f?.lift ? 0xffffff : LOOK.fill.sky);
  hemi.groundColor.set(f?.lift ? 0x8a8a8a : LOOK.fill.ground);
  directFog.density = f?.noFog ? 0 : 0.018;
  moon.visible = !f?.noMoon;
  flagsNow = f ?? null;
}
let flagsNow = null;

// n: the frame number. It seeds the grain and the sample pattern, so the same n always gives the same picture.
function drawView(v, n = 0) {
  setFlags(v.flags); applyView(v);
  pipeline.render(scene, camera, lights, n, { plain: noAir || !!flagsNow?.noFog, samples: samplesOverride ?? undefined });
}

const app = {
  renderer,
  info: () => ({
    name: SHOW.project.name, commit: typeof __COMMIT__ === 'string' ? __COMMIT__ : 'dev', three: THREE.REVISION, mode, tier: tierName, seed,
    format, lightDesktop: compact, take: take ? { name: take.name, frames: take.frames, fps: take.fps } : null, step: clock.step, gl: glFacts(renderer),
    mirror: mirror ? mirror.facts : null,
    standIns: standIns.children.map((o) => ({ kind: o.name === 'lamp' ? 'lamplighter' : o.name, x: o.position.x, z: o.position.z, room: o.userData.room })),
  }),
  setTier, setFormat,
  loadTake(name) {
    if (!TAKES[name]) throw new Error('no such take: ' + name);
    take = TAKES[name];
    moon.shadow.needsUpdate = true;
    return { name: take.name, frames: take.frames, fps: take.fps };
  },
  setSamples(n) { samplesOverride = n > 0 ? n : null; return n; },
  film: () => ({ fps: SHOW.film.fps, targetSeconds: SHOW.film.targetSeconds, takes: Object.keys(TAKES), cut: null }),
  filmState(n) { if (!take) throw new Error('load a take first'); return take.view(n); },
  night: () => null, // the rules state: the game sets this in live and bot mode
  game: null, speed: () => 1, holdAt: () => null, clock: () => ({ steps: clock.step, pictures: 0 }),
  drawFrame(n) { if (!take) throw new Error('load a take first'); drawView(take.view(n), n); },
};
const ready = installInterface(app);

async function boot() {
  if (standError) throw new Error(standError);
  const film = firstTier === 'film', base = import.meta.env.BASE_URL, draw = SHOW.tiers[firstTier].draw;
  const res = film ? '2k' : '1k', baked = params.get('baked') !== '0';
  const mine = params.get('props') === '0' ? null : {
    ...Object.fromEntries(Object.entries(PROPS).filter(([, p]) => p.place.every((at) => finished[at.room]))), ...scans,
  };
  // Independent downloads begin together. Only play modes need pathfinding;
  // room lighting and reflection passes below still run in their original order.
  const [floor, rooms, roomAir, rulesWorld, models, firstLight, portrait] = await Promise.all([
    fetch(freeUrl).then((r) => r.arrayBuffer()),
    loadRooms(finished, base, { res, plain: params.get('surfaces') === '0', look: LOOK, baked,
      aniso: Math.min(renderer.capabilities.getMaxAnisotropy(), film ? 16 : firstTier === 'quest' ? 4 : 8) }),
    loadAir(finished, base, LOOK, { baked }),
    capture || mode === 'autopilot' ? null : loadRulesWorld(navUrl, sightUrl),
    mine ? fetchPropFiles(mine, base, draw) : null,
    capture || mode === 'autopilot' ? null : loadTexture(base + 'firstlight.jpg').catch(() => null),
    capture || mode === 'autopilot' || !finished.paintings ? null :
      loadTexture(base + 'rooms/keeper.jpg').catch(() => null),
  ]);
  const free = new Uint8Array(floor);
  await paintStage('Setting up the galleries…');
  built = rooms;
  scene.add(built.group);
  // whatever stands in a finished room and has no place on its baked sheet takes its soft light from that room's air
  air = roomAir;
  for (const o of [...world.group.children, ...standIns.children]) {
    if (o.isMesh && air.rooms.has(o.userData.room)) air.lit(o.material, o.userData.room);
  }
  // the loose props (things that can be knocked over or broken) stand in finished rooms only; ?props=0 leaves them out
  if (mine) {
    props = await loadProps(mine, base, { res, air, aniso: Math.min(renderer.capabilities.getMaxAnisotropy(), film ? 16 : 8), draw, models });
    scene.add(props.group);
  }
  setTier(firstTier);
  // Each finished room's reflection picture, drawn once now that the room stands complete in its own light:
  // polished stone, brass, steel and worn oak take their mirror light from it. ?mirror=0 leaves it out.
  if (params.get('mirror') !== '0' && built.ids.length) {
    await paintStage('Lighting the Sculpture court…');
    mirror = makeMirror(renderer, MAP, LOOK, { size: SHOW.tiers[firstTier].draw.mirror ?? 256 });
    const inFinished = [...world.group.children, ...standIns.children].filter((o) => o.isMesh && finished[o.userData.room]);
    mirror.draw(scene, built, { hide: [standIns, props?.group, dust, ...inFinished], torch, moon });
    for (const room of built.group.children) for (const o of room.children) if (o.userData.part !== 'glass') mirror.lit(o.material, room.name);
    for (const o of inFinished) mirror.lit(o.material, o.userData.room);
    props?.group.traverse((o) => { if (o.isMesh) mirror.lit(o.material, o.userData.room); });
  }
  if (params.get('samples')) samplesOverride = Number(params.get('samples')) || null;
  if (params.get('take') === 'spot') TAKES.spot = spotTake(params);
  if (params.get('take')) app.loadTake(params.get('take'));

  if (capture) {
    setFormat({ width: Number(params.get('w')) || 1280, height: Number(params.get('h')) || 720 });
    ready();
    return; // draws only when asked
  }

  // Resizing a WebGL canvas clears it. While the desktop menu is over
  // the last frame, let CSS fit that frame and resize the buffer only
  // when we can draw again. An immersive session owns its own size.
  let fitPending = false;
  const fit = () => {
    if (renderer.xr.isPresenting) return;
    fitPending = !!app.game?.screens.desktopPaused;
    // Compare the viewport sizes, not the integer drawing buffer.
    // At reduced resolution even rounding half a pixel can shift the
    // whole image if we switch to cover without a change of aspect.
    canvas.style.objectFit = fitPending && innerWidth * format.height !== innerHeight * format.width ? 'cover' : '';
    if (!fitPending) setFormat({ width: innerWidth, height: innerHeight });
  };
  addEventListener('resize', fit); renderer.xr.addEventListener('sessionend', fit);
  fit();

  if (mode === 'autopilot') {                                // ?mode=probe goes on to the game and its hooks: the probe is the Play settings' (R58)
    if (!take) app.loadTake('court-sweep');
    let n = 0;
    const loop = () => {
      app.drawFrame(n % take.frames);
      n++;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    ready();
    return;
  }

  // live and bot: the game. Title, the night, caught or dawn, and back. In bot mode a scripted player plays it
  // (?mode=bot&bot=careless|average|careful&nights=N&speed=K: K body steps to a picture, for a night that is over sooner).
  const bot = mode === 'bot' ? (params.get('bot') ?? 'average') : null;
  const game = await makeGame({
    scene, camera, renderer, canvas, map: MAP, rules: RULES, free, rulesWorld, firstLight, portrait, seed, project: SHOW.project.name, commit: app.info().commit,
    rooms: ROOMS, finished: Object.keys(finished),              // what the finished rooms draw of the night's things themselves (src/game/own.js)
    settings: tierName !== 'film',                              // R308: the player's own settings are never read on the Film setting
    bot, tune: params.get('tune') === '1' ? true : params.get('tune') === '0' ? false : undefined, nights: Number(params.get('nights')) || 1,
    // What a camera's picture on the tablet leaves out (kit/REQUESTS.md R15): the dust, the rooms the camera cannot see into,
    // and the loose things and casts in the other rooms that no straight line from the camera reaches (src/game/tablet.js: sees).
    // A camera's picture is small: it is drawn from the light copies of the casts where a setting keeps them beside the models
    // (R21, src/world/props.js). On a setting with no copies beside the models this does nothing.
    cameraPicture: (on) => props?.lightCopies?.(on),
    // The game's frame() reports the climate alarm once per picture.
    // Off is told at once, here: the game's frame() goes on to draw the tablet's camera picture, and a feed that is back after
    // the repair must not have the mist in it. On is kept for applyView: the mist reads the flashlight, and the flashlight of
    // this picture is placed there, after the game's frame(). On the Film setting none is made and a made one is told off.
    floorMist: (m) => {
      const film = tierName === 'film';
      if (film || !m.on) { mistNext = null; mist?.frame({ on: false, t: m.t, since: 0 }); } else mistNext = m;
    },
    hideFromCameras: ({ rooms, reach }) => {
      const out = [dust], box = new THREE.Box3();
      for (const room of built.group.children) if (!rooms.has(room.name)) out.push(room);
      for (const o of world.group.children) if (o.userData.room && !rooms.has(o.userData.room)) out.push(o);
      for (const o of props?.group.children ?? []) {
        if (!rooms.has(o.userData.room)) { out.push(o); continue; }
        box.setFromObject(o);
        if (!reach(box.min.x, box.min.z, box.max.x, box.max.z)) out.push(o);
      }
      return out;
    },
  });
  standIns.visible = false;                                  // the game has its own, which move
  if (!film) keepPlayLights(scene, torch, game.creatures.rigs[1].root);
  catchSpill = game.creatures.flashlightDrawn;
  flashlightOut = game.flashlightOut;
  app.game = game;
  app.night = () => game.state();
  // speed: body steps to a picture in bot mode (1: real time, as a person plays). Outside the night (the catch, dawn, the title)
  // at most 6 steps go by between pictures, and a picture is always drawn at the step the game changes from one to the next.
  let speed = bot ? Math.max(1, Math.floor(Number(params.get('speed')) || 1)) : 1;
  app.speed = (k) => { if (bot && k >= 1) speed = Math.floor(k); return speed; };
  let last = 0, xr = null, pictures = 0;
  // for tests: they wait on the game's steps and count its pictures, not seconds. alpha (R405): how far the last picture was
  // into the next body step (0 to 1; 0 while the night is held), so a test can say where between two steps of the rules it stood
  app.clock = () => ({ steps: clock.step, pictures, alpha: clock.alpha, paused: game.screens.paused });
  const resetFrameTime = () => { last = 0; clock.alpha = clock.carry = 0; };
  // For tests only (R199): holdAt(n) holds the night once its rules step (night().step) is n or more. No step is taken from then
  // on and the same instant is drawn picture after picture, so a test can take its pictures of one step of the night, the same
  // step in every run. holdAt() lets the night go on. It gives back the step it holds at, or null. A player has no key for it;
  // in a headset the VR code steps the night (src/xr) and nothing is held.
  let hold = null;
  const held = () => hold !== null && game.phase === 'night' && game.session.night.step >= hold;
  app.holdAt = (n) => { hold = Number.isFinite(n) && n >= 0 ? Math.floor(n) : null; return hold; };
  const loop = (ms) => {
    pictures++;
    const dt = last ? (ms - last) / 1000 : 0;
    last = ms;
    if (xr && xr.frame(dt)) return;                          // WebXR drew the frame or held the interrupted night
    if (fitPending) fit();
    if (speed > 1) {
      const was = game.phase, most = was === 'night' ? speed : Math.min(speed, 6);
      for (let k = 0; k < most && game.phase === was && !held(); k++) clock.advance(() => game.step());
      clock.alpha = 0;
    } else clock.feed(dt, () => game.step(), null, hold === null ? null : held);
    // held: the picture's own number (what its grain is drawn from) is the held step's, not the page's count of steps, which
    // differs from run to run by how long the title stood
    // The flat menu covers the canvas. Keep input, sound and title readiness
    // ticking without rendering a second, invisible museum behind the still.
    // Immersive frames already took the XR path above.
    const view = game.frame(clock.alpha);
    if (mode === 'live' && game.phase === 'title' && game.screens.titleUp) return;
    drawView(view, held() ? hold * BODY_PER_RULE : clock.step);
  };

  // ==== HOOKS ==== (R6) The other helpers' lines go here and nowhere else in this file: each is one import at the top,
  // on a line ending `// HOOK`, and one call below. What a hook may use: `game` (src/game/game.js: step, frame, onSounds, onScreen,
  // setSource, body, state, screen, phase), `app` (window.__game), `renderer`, `scene`, `camera`, `canvas`, `clock`, `params`.
  //   sound (src/audio/):  attachSound(game)        game.onSounds(fn): see src/game/SOUNDS.md
  //   VR (src/xr/, R9), live mode only. `player` is the game's body (game.body.state: x, z, yaw, pitch, eye).
  //     In a headset the night still steps: src/xr/index.js runs clock.feed(dt, () => game.step()), takes the game's picture of
  //     the instant from game.frame(clock.alpha), and the sticks reach the body through game.setSource(source), never by moving it.
  if (mode === 'live') xr = installXR({ renderer, scene, camera, clock, resetFrameTime, setTier, tier: () => tierName, applyView, drawView, game, inMetaBrowser,
    player: game.body, free, grid: { NX: 600, NY: 400, res: 0.1 }, speeds: RULES.player, note });
  const sound = attachSound(game);                           // sound: plays each rules step's list (src/game/SOUNDS.md); off in capture mode and with ?sound=0
  // R308: the loudness the player set, as a share of the level the page starts with (1, or ?level=). Nothing is called while it
  // stands at its first value, so a player who never opens the settings hears the game as it was.
  if (game.settings && sound.on) {
    const base = sound.facts().level, loud = () => sound.level(base * game.settings.get().loud);
    if (game.settings.get().loud !== game.settings.first().loud) loud();
    game.settings.onChange((name) => { if (name === 'loud') loud(); });
  }
  //   Play settings:       the loading step behind its screen, then holding the pace; on a probe page (?mode=live&probe=1) the
  //     fixed walk and its words instead of the game's loop (src/core/start.js). Last of the hooks, so that what the others put
  //     in the scene is drawn once too.
  if (await startPlay({ renderer, scene, camera, app, params, drawView, applyView, pipeline, prepareCover: xr?.hands.prepareCover })) { ready(); return; }   // true: the probe has the page
  // ==== END OF HOOKS ====

  renderer.setAnimationLoop(loop);                           // one loop with and without a headset
  game.screens.open();                                       // R421: from here the title takes the player's start (src/game/screens.js); a page that could not start never comes here
  ready();
}
boot().catch((e) => { note.textContent = 'Could not start: ' + e.message; console.error(e); });
