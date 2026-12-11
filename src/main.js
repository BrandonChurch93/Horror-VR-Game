import * as THREE from 'three';
import SHOW from '../config/showcase.json';
import RULES from '../config/rules.json';
import MAP from '../data/map.json';
import freeUrl from '../data/free.u8?url';
import { Random } from './core/random.js';
import { Clock } from './core/time.js';
import { makeRenderer, glFacts } from './core/renderer.js';
import { buildGreybox, buildStandIns } from './world/greybox.js';
import { buildDust } from './world/dust.js';
import { makePlayer } from './game/player.js';
import { TAKES } from './film/takes.js';
import { installInterface } from './capture/interface.js';

const params = new URLSearchParams(location.search);
const MODES = ['live', 'capture', 'autopilot', 'probe', 'bot'];
const mode = MODES.includes(params.get('mode')) ? params.get('mode') : 'live';
const capture = mode === 'capture';
const seed = Number(params.get('seed') ?? SHOW.seed) >>> 0;
const note = document.getElementById('note');
const canvas = document.getElementById('view');

const random = new Random(seed);
const clock = new Clock();
const renderer = makeRenderer(canvas, { capture });
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
scene.fog = new THREE.FogExp2(0x04060a, 0.018);
const camera = new THREE.PerspectiveCamera(70, 16 / 9, 0.05, 140);
camera.rotation.order = 'YXZ';
scene.add(camera);

const world = buildGreybox(MAP);
scene.add(world.group);
scene.add(buildStandIns(MAP));
const hemi = new THREE.HemisphereLight(0x8fa6c8, 0x1a1612, 0.05);
scene.add(hemi);

// the flashlight: in the right hand, a little below and beside the eyes
const torch = new THREE.SpotLight(0xfff1d6, 90, 32, 0.42, 0.55, 1.5);
torch.castShadow = true;
torch.shadow.bias = -0.0004;
torch.shadow.normalBias = 0.02;
torch.shadow.camera.near = 0.1;
torch.shadow.camera.far = 34;
scene.add(torch, torch.target);
let dust = null;

let tierName = null, tier = null, take = null, format = { width: 1280, height: 720 };
const _dir = new THREE.Vector3(), _off = new THREE.Vector3(), _e = new THREE.Euler(0, 0, 0, 'YXZ');

function setTier(name) {
  if (!SHOW.tiers[name]) throw new Error('no such setting: ' + name);
  tierName = name; tier = SHOW.tiers[name];
  const d = tier.draw;
  torch.shadow.mapSize.set(d.shadowSize, d.shadowSize);
  if (torch.shadow.map) { torch.shadow.map.dispose(); torch.shadow.map = null; }
  if (dust) { scene.remove(dust); dust.geometry.dispose(); dust.material.dispose(); }
  dust = buildDust(random, d.dust, { x0: 0, x1: MAP.W, z0: 0, z1: MAP.H, h: 4 });
  scene.add(dust);
  setFormat(format);
  return name;
}

function setFormat(f) {
  format = { width: Math.round(f.width), height: Math.round(f.height) };
  const pr = capture ? 1 : Math.min(window.devicePixelRatio || 1, 2) * (tier?.draw.pixelRatio ?? 1);
  renderer.setPixelRatio(pr);
  renderer.setSize(format.width, format.height, capture);
  if (!capture) { canvas.style.width = '100vw'; canvas.style.height = '100vh'; }
  camera.aspect = format.width / format.height;
  camera.updateProjectionMatrix();
  if (dust) dust.material.uniforms.uPx.value = format.height * pr;
  return format;
}

// everything the picture needs for one instant
function applyView(v) {
  camera.position.set(v.pos[0], v.pos[1], v.pos[2]);
  camera.rotation.set(v.pitch, v.yaw, 0);
  if (camera.fov !== v.fov) { camera.fov = v.fov; camera.updateProjectionMatrix(); }
  camera.updateMatrixWorld(true);
  _off.set(0.22, -0.2, -0.1).applyQuaternion(camera.quaternion);
  torch.position.copy(camera.position).add(_off);
  _e.set(v.pitch + v.torch.pitch, v.yaw + v.torch.yaw, 0);
  _dir.set(0, 0, -1).applyEuler(_e);
  torch.target.position.copy(torch.position).addScaledVector(_dir, 10);
  torch.target.updateMatrixWorld(true);
  torch.visible = !!v.torch.on;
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
  if (dust) dust.visible = !hide.includes('dust');
  hemi.intensity = 0.05 + (f?.lift ?? 0);
  hemi.color.set(f?.lift ? 0xffffff : 0x8fa6c8);
  hemi.groundColor.set(f?.lift ? 0x8a8a8a : 0x1a1612);
  scene.fog.density = f?.noFog ? 0 : 0.018;
}

function drawView(v) { setFlags(v.flags); applyView(v); renderer.render(scene, camera); }

const app = {
  renderer,
  info: () => ({
    name: SHOW.project.name, commit: typeof __COMMIT__ === 'string' ? __COMMIT__ : 'dev', three: THREE.REVISION, mode, tier: tierName, seed,
    format, take: take ? { name: take.name, frames: take.frames, fps: take.fps } : null, step: clock.step, gl: glFacts(renderer),
  }),
  setTier, setFormat,
  loadTake(name) { if (!TAKES[name]) throw new Error('no such take: ' + name); take = TAKES[name]; return { name: take.name, frames: take.frames, fps: take.fps }; },
  film: () => ({ fps: SHOW.film.fps, targetSeconds: SHOW.film.targetSeconds, takes: Object.keys(TAKES), cut: null }),
  filmState(n) { if (!take) throw new Error('load a take first'); return take.view(n); },
  night: () => null, // the rules state, once the rules engine runs in the browser
  drawFrame(n) { if (!take) throw new Error('load a take first'); drawView(take.view(n)); },
};
const ready = installInterface(app);

async function boot() {
  const free = new Uint8Array(await (await fetch(freeUrl)).arrayBuffer());
  setTier(SHOW.tiers[params.get('tier')] ? params.get('tier') : capture ? 'film' : 'desktop');
  if (params.get('take')) app.loadTake(params.get('take'));

  if (capture) {
    setFormat({ width: Number(params.get('w')) || 1280, height: Number(params.get('h')) || 720 });
    ready();
    return; // draws only when asked
  }

  const fit = () => setFormat({ width: innerWidth, height: innerHeight });
  addEventListener('resize', fit);
  fit();

  if (mode === 'autopilot' || mode === 'probe') {
    if (!take) app.loadTake('court-sweep');
    const times = [];
    let n = 0, last = 0;
    const loop = (ms) => {
      if (last) times.push(ms - last);
      last = ms;
      app.drawFrame(n % take.frames);
      n++;
      if (mode === 'probe' && n === 600) {
        const s = times.slice(60).sort((a, b) => a - b), q = (p) => s[Math.floor(p * (s.length - 1))];
        const g = glFacts(renderer);
        note.textContent = `PROBE ${tierName} ${format.width}x${format.height}\nframes ${s.length}  median ${q(0.5).toFixed(1)} ms  p95 ${q(0.95).toFixed(1)} ms  worst ${q(1).toFixed(1)} ms\n${g.card}\ncommit ${app.info().commit}`;
        return;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    ready();
    return;
  }

  // live: keyboard and mouse
  const player = makePlayer({ start: MAP.start, free, NX: 600, NY: 400, res: 0.1, speeds: RULES.player ?? { walk: 2, run: 4, sneak: 1 } });
  player.bind(canvas);
  note.textContent = 'Click to look. W A S D to walk, Shift to run, Ctrl to sneak, F for the flashlight. Grey-box stand-ins: nothing here is final.';
  let last = 0;
  const loop = (ms) => {
    clock.feed(last ? (ms - last) / 1000 : 0, () => player.step());
    last = ms;
    drawView(player.view(clock.alpha, clock.seconds + clock.alpha / 60));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  ready();
}
boot().catch((e) => { note.textContent = 'Could not start: ' + e.message; console.error(e); });
