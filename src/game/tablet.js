import * as THREE from 'three';

// The tablet: held up in front of the eyes, it shows one of the nine cameras, the clock and tonight's job sheet.
// Stand-in: a dark slab with a picture. The camera's picture is drawn into a small target a few times a second.
// With the cameras out (J11) or the building full of haze (J3) there is no picture, as the rules have it.
export function buildTablet({ map, rules, renderer, camera }) {
  const feed = rules.stage.feed, AWAY = 0.26, W = 0.24, H = W * feed.height / feed.width;   // nearer than the grid lets a wall come to the eyes
  const group = new THREE.Group(); group.name = 'tablet'; group.visible = false;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, H + 0.05, 0.008), new THREE.MeshBasicMaterial({ color: '#050506' }));
  slab.position.z = -0.005; group.add(slab);
  const target = new THREE.WebGLRenderTarget(feed.width, feed.height, { type: THREE.HalfFloatType, depthBuffer: true });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: target.texture, color: new THREE.Color(0.5, 0.5, 0.5) }));
  screen.position.y = 0.009; group.add(screen);
  // words: a strip under the picture, and a card in place of the picture when there is none
  const canvasFor = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, g: c.getContext('2d'), t, text: null }; };
  const strip = canvasFor(1024, 128), card = canvasFor(feed.width, feed.height);
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(W, W * 128 / 1024), new THREE.MeshBasicMaterial({ map: strip.t, color: new THREE.Color(0.35, 0.35, 0.35) }));
  bar.position.y = 0.009 - H / 2 - W * 64 / 1024 - 0.002; group.add(bar);
  const blank = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: card.t, color: new THREE.Color(0.3, 0.3, 0.3) }));
  blank.position.set(0, 0.009, 0.0005); blank.visible = false; group.add(blank);
  camera.add(group);

  // the nine cameras: where each stands and looks (map.cams: x, y, h, dir in degrees on the map; all aim at a point `cam_target` m up)
  const lens = new THREE.PerspectiveCamera(2 * Math.atan(Math.tan(map.cam_fov * Math.PI / 360) * feed.height / feed.width) * 180 / Math.PI, feed.width / feed.height, 0.1, 80);
  const sight = new THREE.AmbientLight('#b8ffd0', 0);   // what the cameras see by; dark except while a camera's picture is drawn
  function aim(i) {
    const c = map.cams[i], a = c.dir * Math.PI / 180;
    lens.position.set(c.x + Math.cos(a) * 0.2, c.h - 0.1, c.y + Math.sin(a) * 0.2);
    lens.lookAt(c.x + Math.cos(a) * 7, map.cam_target, c.y + Math.sin(a) * 7);
    lens.updateMatrixWorld(true);
  }
  function write(s, lines, size, color = '#bfe8c8') {
    const text = lines.join('\n'); if (s.text === text) return; s.text = text;
    s.g.fillStyle = '#020403'; s.g.fillRect(0, 0, s.c.width, s.c.height);
    s.g.fillStyle = color; s.g.font = `${size}px ui-monospace, Menlo, Consolas, monospace`; s.g.textBaseline = 'middle';
    lines.forEach((l, i) => s.g.fillText(l, 18, s.c.height * (i + 0.5) / lines.length));
    s.t.needsUpdate = true;
  }

  let up = 0, since = 1e9, due = false, shown = -1;
  // One body step. on: the tablet is held up; cam: which camera; session: the night
  function step({ on, cam, session }) {
    up += ((on ? 1 : 0) - up) * 0.25; if (up < 0.01 && !on) up = 0;
    group.visible = up > 0;
    group.position.set(0, -0.02 - (1 - up) * 0.3, -AWAY); group.rotation.x = -(1 - up) * 0.9;
    if (!on) { since = 1e9; due = false; shown = -1; return; }
    const night = session.night, F = night.F, c = map.cams[cam];
    const left = night.jobs.filter((j) => j.fixedAt < 0), mine = (j) => session.body.jobs.find((q) => q.code === j.code);
    const sheet = left.length ? 'Broken: ' + left.map((j) => `${mine(j).what} (${session.roomName(mine(j))})`).join('; ') : night.jobs.length ? 'Nothing broken right now.' : 'Nothing broken yet.';
    write(strip, [`${session.clock}    Camera ${cam + 1} of ${map.cams.length}: ${c.name}`, sheet.length > 84 ? sheet.slice(0, 82) + '...' : sheet], 30);
    const dead = F.nocam ? ['No picture.', 'The camera server is down.'] : F.haze ? ['No picture.', 'The cameras see only haze.'] : null;
    blank.visible = !!dead; screen.visible = !dead;
    if (dead) { write(card, dead, 26, '#d0a070'); due = false; return; }
    if (++since >= feed.every || cam !== shown) { since = 0; due = true; shown = cam; }
  }
  // Once a picture, before the view is drawn: draws the camera's picture if one is due.
  // scene: what the cameras look at; hide: things no camera should show (the tablet itself is always left out)
  function draw({ scene, hide = [] }) {
    if (!due || shown < 0) return false;
    due = false;
    aim(shown);
    const was = hide.map((o) => o?.visible), keep = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate, back = scene.background;
    hide.forEach((o) => { if (o) o.visible = false; }); group.visible = false;
    sight.intensity = rules.stage.nightSight; renderer.shadowMap.autoUpdate = false;     // the shadows of the last picture serve: no second shadow pass
    renderer.setRenderTarget(target); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, lens);
    renderer.setRenderTarget(keep); renderer.shadowMap.autoUpdate = auto; sight.intensity = 0; scene.background = back;
    hide.forEach((o, i) => { if (o) o.visible = was[i]; }); group.visible = true;
    return true;
  }
  function reset() { up = 0; since = 1e9; due = false; shown = -1; group.visible = false; }
  return { group, sight, step, draw, reset, lens, aim, get shown() { return shown; } };
}
