import * as THREE from 'three';

// The dial stays put. Its two arrows run clockwise as seen from Storage,
// looking north. Only the band on the actual handwheel turns.
function dial() {
  const xyz = [], rgb = [], ink = new THREE.Color();
  const point = (r, angle, depth) => {
    const a = THREE.MathUtils.degToRad(angle);
    xyz.push(r * Math.sin(a), r * Math.cos(a), depth);
    rgb.push(ink.r, ink.g, ink.b);
  };
  function arc(lo, hi, start, end, depth, color) {
    ink.set(color);
    const n = Math.ceil((end - start) / 6);
    for (let i = 0; i < n; i++) {
      const a = start + (end - start) * i / n, b = start + (end - start) * (i + 1) / n;
      point(lo, a, depth); point(lo, b, depth); point(hi, b, depth);
      point(lo, a, depth); point(hi, b, depth); point(hi, a, depth);
    }
  }
  arc(0.074, 0.234, 0, 360, 0, '#232621');
  arc(0.228, 0.232, 0, 360, 0.001, '#a37e49');
  arc(0.084, 0.088, 0, 360, 0.001, '#926a43');
  for (let a = 0; a < 360; a += 10) {
    arc(0.102, a % 30 ? 0.11 : 0.122, a, a + 1.6, 0.001, '#c79b60');
  }
  for (const a of [-75, 105]) {
    arc(0.191, 0.201, a, a + 124, 0.002, '#ffd17b');
    point(0.171, a + 123, 0.0025); point(0.196, a + 138, 0.0025); point(0.221, a + 123, 0.0025);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true }));
  m.position.z = -0.059;
  return m;
}

// A painted sleeve, with a pale stripe on one quadrant so even a small
// amount of saved rotation can be seen with the flashlight off.
function sleeve(radius) {
  const g = new THREE.TorusGeometry(radius, 0.017, 8, 64), uv = g.attributes.uv;
  const gold = new THREE.Color('#f69437'), edge = new THREE.Color('#532d1b');
  const stripe = new THREE.Color('#fff1c9'), ink = new THREE.Color(), colors = [];
  for (let i = 0; i < uv.count; i++) {
    const u = Math.round(uv.getX(i) * 64), v = uv.getY(i);
    ink.copy(u >= 14 && u <= 18 ? stripe : u % 16 === 0 ? edge : gold);
    ink.multiplyScalar(0.22 + 0.78 * Math.max(0, Math.sin(2 * Math.PI * v + 0.45)));
    colors.push(ink.r, ink.g, ink.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true }));
}

// One batch of tapered drops. Evaluate short arcs from game time so a
// pause freezes both eyes in the same picture. No wall clock or rules RNG.
function spray() {
  const drops = 112, pos = new THREE.BufferAttribute(new Float32Array(drops * 9), 3);
  pos.setUsage(THREE.DynamicDrawUsage);
  const g = new THREE.BufferGeometry(), colors = [];
  for (let i = 0; i < drops; i++) {
    const s = i % 4 ? 0.38 : 1;
    colors.push(0.14 * s, 0.32 * s, 0.47 * s, 0.58 * s, 0.86 * s, s, 0.06, 0.13, 0.21);
  }
  g.setAttribute('position', pos);
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0.36, -0.5, 0.2), 1);
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
    vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.75, depthWrite: false,
  }));
  mesh.material.forceSinglePass = true;
  mesh.position.set(0.026, -0.267, -0.092);
  mesh.name = 'Burst pipe spray';
  function draw(time, closed) {
    const pressure = 1 - 0.82 * closed;
    const count = Math.ceil(drops * pressure);
    g.setDrawRange(0, count * 3);
    for (let i = 0; i < count; i++) {
      const vx = (0.96 + (i * 0.713 % 0.63)) * pressure;
      const vy = (0.3 + (i * 0.537 % 0.94)) * pressure;
      const vz = (0.28 + (i * 0.319 % 0.52)) * pressure;
      const life = (vy + Math.sqrt(vy * vy + 19.6 * 0.965)) / 9.8;
      const t = (time + i * 0.1117) % life, tail = Math.max(0, t - 0.012 - i % 6 * 0.004);
      const k = i * 3, dx = (vy - 9.8 * t) * 0.0016, dy = vx * 0.002;
      pos.setXYZ(k, vx * t - dx, t * (vy - 4.9 * t) + dy, vz * t);
      pos.setXYZ(k + 1, vx * t + dx, t * (vy - 4.9 * t) - dy, vz * t);
      pos.setXYZ(k + 2, vx * tail, tail * (vy - 4.9 * tail), vz * tail);
    }
    pos.needsUpdate = true;
  }
  return { mesh, draw };
}

export function buildValve(hub, radius) {
  const group = new THREE.Group(), plate = dial(), rim = sleeve(radius), water = spray();
  group.position.set(hub.x, hub.y, hub.z);
  group.name = 'Storage shutoff';
  group.add(plate, rim, water.mesh);
  group.visible = false;
  function show(wheel, leak, time) {
    group.visible = !!wheel;
    water.mesh.visible = !!wheel && leak;
    if (!wheel) return;
    rim.rotation.z = THREE.MathUtils.degToRad(wheel.value);
    rim.material.color.setScalar(leak ? 0.44 : 0.055);
    plate.material.color.setScalar(leak ? 0.55 : 0.07);
    if (leak) water.draw(time, wheel.progress);
  }
  return { group, show };
}
