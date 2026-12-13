import * as THREE from 'three';

// The tablet: held up in front of the eyes, it shows one of the nine cameras, the clock and tonight's job sheet.
// Stand-in: a dark slab with a picture. The camera's picture is drawn into a small target a few times a second.
// With the cameras out (J11) or the building full of haze (J3) there is no picture, as the rules have it.
export function buildTablet({ map, rules, renderer, camera }) {
  const feed = rules.stage.feed, AWAY = 0.26, W = 0.24, H = W * feed.height / feed.width;   // nearer than the grid lets a wall come to the eyes
  const group = new THREE.Group(); group.name = 'tablet'; group.visible = false;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, H + 0.05, 0.008), new THREE.MeshBasicMaterial({ color: '#050506' }));
  slab.position.z = -0.005; group.add(slab);
  // The picture keeps its own small copies down to one dot, which is its mean: the camera's gain reads it (below).
  const target = new THREE.WebGLRenderTarget(feed.width, feed.height, { type: THREE.HalfFloatType, depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  // The camera's own gain, as a security camera has in low light (R50): a picture whose mean is under `feed.level` is shown
  // brighter by as much as brings its mean up to it; a picture over it is left as it is. It is the tablet's picture only:
  // no room's light and no Film setting is touched, and no rule reads it.
  const level = { value: feed.level };
  const picture = new THREE.MeshBasicMaterial({ map: target.texture, color: new THREE.Color(0.5, 0.5, 0.5) });
  picture.onBeforeCompile = (sh) => {
    sh.uniforms.feedLevel = level;
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform float feedLevel;\nvoid main() {').replace('#include <map_fragment>',
      '#include <map_fragment>\n\t{ float mean = dot( textureLod( map, vec2( 0.5 ), 16.0 ).rgb, vec3( 0.2126, 0.7152, 0.0722 ) ); diffuseColor.rgb *= max( 1.0, feedLevel / max( mean, 1e-4 ) ); }');
  };
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(W, H), picture);
  screen.position.y = 0.009; group.add(screen);
  // words: a strip under the picture, and a card in place of the picture when there is none
  const canvasFor = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, g: c.getContext('2d'), t, text: null }; };
  const strip = canvasFor(1024, 128), card = canvasFor(feed.width, feed.height);
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(W, W * 128 / 1024), new THREE.MeshBasicMaterial({ map: strip.t, color: new THREE.Color(0.35, 0.35, 0.35) }));
  bar.position.y = 0.009 - H / 2 - W * 64 / 1024 - 0.002; group.add(bar);
  const blank = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: card.t, color: new THREE.Color(0.3, 0.3, 0.3) }));
  blank.position.set(0, 0.009, 0.0005); blank.visible = false; group.add(blank);
  // The tablet is in the hand, in front of everything: it is drawn after the building and over it, so a wall the player stands
  // against does not cut through it (R51). Its own parts keep their order: slab, picture and words, the card.
  [slab, screen, bar, blank].forEach((m, k) => { m.material.depthFunc = THREE.AlwaysDepth; m.renderOrder = 1000 + (m === slab ? 0 : m === blank ? 2 : 1); });
  camera.add(group);
  // made now, not at the first picture in the middle of a night
  renderer.initRenderTarget?.(target); renderer.initTexture?.(strip.t); renderer.initTexture?.(card.t);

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
    const text = lines.join('\n'); s.lines = lines; if (s.text === text) return; s.text = text;
    s.g.fillStyle = '#020403'; s.g.fillRect(0, 0, s.c.width, s.c.height);
    s.g.fillStyle = color; s.g.font = `${size}px ui-monospace, Menlo, Consolas, monospace`; s.g.textBaseline = 'middle';
    lines.forEach((l, i) => s.g.fillText(l, 18, s.c.height * (i + 0.5) / lines.length));
    s.t.needsUpdate = true;
  }

  // What a camera can see into (kit/REQUESTS.md R15): on the plan, a straight line from the camera passes from one room to the next
  // only through a door or an arch. Furniture is not counted (the cameras hang above it) and neither is a door's height, so the
  // answer errs toward drawing. sees(i) answers { rooms, reach }: the rooms with a place the camera's picture holds and a line reaches,
  // and reach(x0, z0, x1, z1): whether a line reaches the middle, a corner or the middle of a side of that box on the floor.
  const roomAt = (x, z) => { for (const r of map.rooms) for (const q of r.rects) if (x >= q[0] && x < q[2] && z >= q[1] && z < q[3]) return r.id; return null; };
  const through = (a, b, x, z) => map.doors.some((d) => ((d.a === a && d.b === b) || (d.a === b && d.b === a))
    && Math.abs((d.wall === 'h' ? x : z) - (d.wall === 'h' ? d.x : d.y)) <= d.w / 2 && Math.abs((d.wall === 'h' ? z : x) - (d.wall === 'h' ? d.y : d.x)) <= 2 * map.wall);
  const seen = new Map(), frustum = new THREE.Frustum(), point = new THREE.Vector3(), GAP = 0.5, STEP = 0.05;
  function sees(i) {
    if (seen.has(i)) return seen.get(i);
    aim(i); frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(lens.projectionMatrix, lens.matrixWorldInverse));
    const cx = lens.position.x, cz = lens.position.z, home = map.cams[i].room;
    const line = (x, z) => {
      const dx = x - cx, dz = z - cz, n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / STEP));
      for (let k = 1, at = home; k <= n; k++) {
        const px = cx + dx * k / n, pz = cz + dz * k / n, r = roomAt(px, pz);
        if (r && r !== at) { if (!through(at, r, px, pz)) return false; at = r; }
      }
      return true;
    };
    const reach = (x0, z0, x1, z1) => { for (const fx of [0.5, 0, 1]) for (const fz of [0.5, 0, 1]) if (line(x0 + (x1 - x0) * fx, z0 + (z1 - z0) * fz)) return true; return false; };
    const rooms = new Set([home]);
    for (const r of map.rooms) {
      if (rooms.has(r.id)) continue;
      look: for (const q of r.rects) for (let z = q[1] + GAP / 2; z < q[3]; z += GAP) for (let x = q[0] + GAP / 2; x < q[2]; x += GAP) {
        if ([0, r.ceil / 2, r.ceil].some((h) => frustum.containsPoint(point.set(x, h, z))) && line(x, z)) { rooms.add(r.id); break look; }
      }
    }
    const answer = { cam: i, rooms, reach };
    seen.set(i, answer); return answer;
  }

  let up = 0, since = 1e9, due = false, shown = -1, pictures = 0, last = -1, lastAt = -1e9;
  let said = null;                                         // the words on the tablet now, for tests and for a board in a headset (R52); null with the tablet down
  // what the camera's picture cost the last time it was drawn, how many have been drawn, and (for tests) how wide the lens it was
  // drawn through is, in degrees across the picture, read back from the lens itself (the map's cam_fov)
  const cost = { drawn: 0, calls: 0, triangles: 0, across: 0 };
  // One body step. on: the tablet is held up; cam: which camera; session: the night
  function step({ on, cam, session }) {
    up += ((on ? 1 : 0) - up) * 0.25; if (up < 0.01 && !on) up = 0;
    group.visible = up > 0;
    group.position.set(0, -0.02 - (1 - up) * 0.3, -AWAY); group.rotation.x = -(1 - up) * 0.9;
    if (!on) { since = 1e9; due = false; shown = -1; said = null; return; }
    const night = session.night, F = night.F, c = map.cams[cam];
    const left = night.jobs.filter((j) => j.fixedAt < 0), mine = (j) => session.body.jobs.find((q) => q.code === j.code);
    const sheet = left.length ? 'Broken: ' + left.map((j) => `${mine(j).what} (${session.roomName(mine(j))})`).join('; ') : night.jobs.length ? 'Nothing broken right now.' : 'Nothing broken yet.';
    write(strip, [`${session.clock}    Camera ${cam + 1} of ${map.cams.length}: ${c.name}`, sheet.length > 84 ? sheet.slice(0, 82) + '...' : sheet], 30);
    said = { clock: session.clock, camera: cam + 1, cameras: map.cams.length, name: c.name, sheet, lines: strip.lines, noPicture: null };
    const dead = F.nocam ? ['No picture.', 'The camera server is down.'] : F.haze ? ['No picture.', 'The cameras see only haze.'] : null;
    blank.visible = !!dead; screen.visible = !dead;
    if (dead) { write(card, dead, 26, '#d0a070'); said.noPicture = dead; due = false; return; }
    if (++since >= feed.every || cam !== shown) { since = 0; due = true; shown = cam; }
  }
  // Once a picture, before the view is drawn: draws the camera's picture if one is due, and at most once in `feed.pictures`
  // pictures of the view (a change of camera is drawn at once), so a slow machine does not draw it with every picture.
  // scene: what the cameras look at; hiding(sees(camera)): the things this camera's picture leaves out (the tablet itself always is)
  // around(true) is called just before the camera's picture is drawn and around(false) just after (R21: the light copies of the casts)
  function draw({ scene, hiding = () => [], around = null }) {
    pictures++;
    if (!due || shown < 0 || (shown === last && pictures - lastAt < feed.pictures)) return false;
    due = false; last = shown; lastAt = pictures;
    const hide = hiding(sees(shown));
    aim(shown);
    const was = hide.map((o) => o?.visible), keep = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate, back = scene.background;
    hide.forEach((o) => { if (o) o.visible = false; }); group.visible = false;
    level.value = rules.stage.feed.level;
    sight.intensity = rules.stage.nightSight; renderer.shadowMap.autoUpdate = false;     // the shadows of the last picture serve: no second shadow pass
    const info = renderer.info, c0 = info.autoReset ? 0 : info.render.calls, t0 = info.autoReset ? 0 : info.render.triangles;
    const eyes = renderer.xr.enabled; renderer.xr.enabled = false;                          // a camera's picture is one flat picture, never the headset's two eyes (R29)
    around?.(true);
    renderer.setRenderTarget(target); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, lens);
    around?.(false);
    renderer.xr.enabled = eyes;
    cost.drawn++; cost.calls = info.render.calls - c0; cost.triangles = info.render.triangles - t0;
    cost.across = +(2 * Math.atan(1 / lens.projectionMatrix.elements[0]) * 180 / Math.PI).toFixed(2);
    renderer.setRenderTarget(keep); renderer.shadowMap.autoUpdate = auto; sight.intensity = 0; scene.background = back;
    hide.forEach((o, i) => { if (o) o.visible = was[i]; }); group.visible = true;
    return true;
  }
  function reset() { up = 0; since = 1e9; due = false; shown = -1; last = -1; said = null; group.visible = false; }
  // For tests only: the camera's picture is drawn again with the next picture of the view, though no step has gone by. A held
  // night (holdAt, R199) takes no step, so nothing else would draw it again after a test leaves a creature out or sets a gain
  // (tools/feed.mjs). false with the tablet down. A player has no key for it.
  function again() { if (shown < 0) return false; due = true; lastAt = -1e9; return true; }
  // words(): null with the tablet down; else { clock, camera (1 to 9), cameras, name, sheet (the whole job sheet), lines (the two lines as drawn), noPicture (null, or the two lines of the card) }
  return { group, sight, step, draw, reset, again, lens, aim, sees, cost, words: () => (said ? { ...said } : null), get shown() { return shown; } };
}
