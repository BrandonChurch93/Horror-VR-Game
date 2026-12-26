// R713. Inserted in the isolated R711 motion recipe, never the installed game.
// One recorded blow. The guard brushes the east side, travelling south.
// The bearing away from contact, in model space, is close to +Z. The two
// shoulders carry out down that line, the heel skids back off the table.
// Same units and order as R711: degrees, mm, m/s, degrees, m/s, side.
// A shorter slide still needs to clear the edge before gravity wins.
// An optional last term front-loads that piece's lateral velocity.
import { Color, Float32BufferAttribute } from 'three';

export const paths = {
  foot:    [-126, 395, 0,    39, .32,  0, .97],
  mouth:   [  77, 367, 2.12, 23, .79],
  ear_l:   [  33, 820, 1.72, 71, .83],
  ear_r:   [ 163, 764, 1.70,-39, .64],
  sherd0:  [  35, 457, 1.28,-25, .41,  1],
  sherd1:  [  57, 786, 1.56, 24, .76, -1],
  sherd2:  [  88, 624, 1.23,-12, .46,  1],
  sherd3:  [ 117, 820, 1.41, 43, .91,  1],
  sherd4:  [ 153, 515, 1.33,-29, .47, -1],
  sherd5:  [ 201, 405, 1.24, 12, .72,  1, .81],
  sherd6:  [-102, 375, 1.42, 21, .36, -1, .81],
  sherd7:  [ -71, 390, 1.31,-16, .59,  1, .81]
};

// Half-open vertex ranges of the opposing triangles of the cuts. Derived
// from the exported indexed crock batch and independently rebuilt by
// terracotta-check. None share a vertex with glaze or black slip. This
// keeps two draws and unchanged UVs, including at the intact instant.
export const bands = [
  [741,869],[1637,1765],[1861,1893],[1941,2019],[2091,2115],[2151,2229],
  [2349,2389],[2449,2527],[2623,2655],[2703,2781],[2853,2877],[2913,2991],
  [3111,3151],[3211,3289],[3385,3417],[3465,3543],[3639,3671],[3719,3797]
];
export const core = '#ffe6ba';
function biscuit(mesh) {
  if (mesh.userData.part !== 'crock') return;
  const g = mesh.geometry, n = g.attributes.position.count;
  if (n !== 3797 || g.attributes.color) throw Error('N22 clay layout');
  const color = new Float32BufferAttribute(new Float32Array(3*n).fill(1), 3);
  // three.js multiplies vertex colours in linear space. Use a reflective
  // biscuit, not emission, a light, a change to exposure or another jar.
  const a = new Color(core), b = new Color('#b3a78d');
  for (const [lo,hi] of bands) for (let i=lo; i<hi; i++) {
    color.setXYZ(i, a.r/b.r, a.g/b.g, a.b/b.b);
  }
  g.setAttribute('color', color);
  if (mesh.material) mesh.material.vertexColors = true;
}
