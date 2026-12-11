import * as THREE from 'three';

// Dust in the flashlight beam. Every speck's place is worked out from the time alone, so any frame can be drawn alone.
export function buildDust(random, count, box) {
  const rnd = random.fresh('dust');
  const base = new Float32Array(count * 3), wob = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    base[i * 3] = box.x0 + rnd() * (box.x1 - box.x0);
    base[i * 3 + 1] = 0.1 + rnd() * (box.h - 0.2);
    base[i * 3 + 2] = box.z0 + rnd() * (box.z1 - box.z0);
    wob[i * 4] = rnd() * 6.283; wob[i * 4 + 1] = 0.05 + rnd() * 0.12; wob[i * 4 + 2] = 0.15 + rnd() * 0.35; wob[i * 4 + 3] = 0.6 + rnd() * 0.8;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(base, 3));
  g.setAttribute('wob', new THREE.BufferAttribute(wob, 4));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3((box.x0 + box.x1) / 2, box.h / 2, (box.z0 + box.z1) / 2), 60);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uTorchPos: { value: new THREE.Vector3() }, uTorchDir: { value: new THREE.Vector3(0, 0, -1) }, uCone: { value: 0.9 }, uOn: { value: 1 }, uPx: { value: 900 } },
    vertexShader: /* glsl */`
      attribute vec4 wob; uniform float uTime, uCone, uOn, uPx; uniform vec3 uTorchPos, uTorchDir; varying float vA;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * wob.z + wob.x) * wob.y;
        p.y += sin(uTime * wob.z * 0.7 + wob.x * 1.7) * wob.y * 0.6 - mod(uTime * 0.004 * wob.w, 0.2);
        p.z += cos(uTime * wob.z * 0.9 + wob.x * 0.6) * wob.y;
        vec3 d = p - uTorchPos; float dist = length(d);
        float c = dot(d / max(dist, 1e-4), uTorchDir);
        float beam = smoothstep(uCone, mix(uCone, 1.0, 0.6), c);
        vA = uOn * beam * 0.55 / (1.0 + dist * dist * 0.05) * smoothstep(0.25, 0.8, dist);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uPx * 0.0045 * wob.w / max(-mv.z, 0.1), 0.0, 6.0);
      }`,
    fragmentShader: /* glsl */`
      varying float vA;
      void main() { vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(q)) * vA; if (a < 0.002) discard; gl_FragColor = vec4(vec3(1.0, 0.94, 0.82) * a, a); }`,
  });
  const points = new THREE.Points(g, mat);
  points.name = 'dust'; points.frustumCulled = false;
  return points;
}
