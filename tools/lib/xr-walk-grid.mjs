// Lead QA. Find a short cardinal route, never move the body. The caller has
// to walk the actual steps and check each intermediate position on the way.
import assert from 'node:assert/strict';

export function points(body, nav, goal) {
  const { x, z } = body.state, { NX, NY, res } = nav, total = NX*NY;
  const index = (px, pz) => Math.round(px/res) + NX*Math.round(pz/res);
  const at = k => [k%NX*res, Math.floor(k/NX)*res];
  const a = index(x, z), b = index(...goal);
  for (const [k,p] of [[a,[x,z]], [b,goal]]) {
    assert(k >= 0 && k < total && body.ok(...at(k)));
    assert(at(k).every((v,i) => Math.abs(v-p[i]) < 1e-7));
  }
  const parent = new Int32Array(total).fill(-1), q = [a];
  parent[a] = a;
  for (let j = 0; j < q.length && parent[b] < 0; j++) {
    const k = q[j];
    for (const u of [k-NX, k-1, k+1, k+NX]) {
      if (u < 0 || u >= total || parent[u] >= 0 || Math.abs(k%NX-u%NX) > 1 || !body.ok(...at(u))) continue;
      parent[u] = k; q.push(u);
    }
  }
  assert(parent[b] >= 0, 'No free path to ' + goal.join(','));
  const cells = [];
  for (let u = b; u !== a; u = parent[u]) cells.push(at(u));
  return cells.reverse();
}
