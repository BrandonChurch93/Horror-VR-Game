// Walking distances, searched when asked. One search gives the distance from one node to every node, in centimetres,
// the same numbers as the Round 15 table (checked by `npm run nav -- --parity`). Rows are kept, most recent first.
export function makePaths(nav, { keep = 1500 } = {}) {
  const N = nav.N, IP = Int32Array.from(nav.indptr), IX = Int32Array.from(nav.indices);
  const X = Float64Array.from(nav.x), Y = Float64Array.from(nav.y);
  // link lengths from the node positions themselves (nav.json stores them rounded to a tenth of a millimetre)
  const WT = new Float64Array(IX.length);
  let weightGap = 0;
  for (let a = 0; a < N; a++) for (let k = IP[a]; k < IP[a + 1]; k++) {
    const b = IX[k], w = Math.hypot(X[a] - X[b], Y[a] - Y[b]);
    WT[k] = w; weightGap = Math.max(weightGap, Math.abs(w - nav.weights[k]));
  }
  const dist = new Float64Array(N), heap = new Int32Array(N), where = new Int32Array(N);

  function search(src) {
    dist.fill(Infinity); where.fill(-1);
    let n = 0;
    const up = (i) => { const v = heap[i], d = dist[v]; while (i > 0) { const p = (i - 1) >> 1, u = heap[p]; if (dist[u] <= d) break; heap[i] = u; where[u] = i; i = p; } heap[i] = v; where[v] = i; };
    const down = (i) => {
      const v = heap[i], d = dist[v];
      for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && dist[heap[c + 1]] < dist[heap[c]]) c++; const u = heap[c]; if (dist[u] >= d) break; heap[i] = u; where[u] = i; i = c; }
      heap[i] = v; where[v] = i;
    };
    dist[src] = 0; heap[n++] = src; where[src] = 0;
    while (n > 0) {
      const a = heap[0]; where[a] = -2;
      const last = heap[--n];
      if (n > 0) { heap[0] = last; down(0); }
      const da = dist[a];
      for (let k = IP[a]; k < IP[a + 1]; k++) {
        const b = IX[k]; if (where[b] === -2) continue;
        const d = da + WT[k];
        if (d < dist[b]) { dist[b] = d; if (where[b] === -1) { heap[n] = b; up(n++); } else up(where[b]); }
      }
    }
    const out = new Uint16Array(N);
    for (let i = 0; i < N; i++) out[i] = Math.round(dist[i] * 100);
    return out;
  }

  const rows = new Map(); // insertion order = age
  function row(a) {
    let r = rows.get(a);
    if (r) { if (keep) { rows.delete(a); rows.set(a, r); } return r; }
    r = search(a);
    if (keep) { rows.set(a, r); if (rows.size > keep) rows.delete(rows.keys().next().value); }
    return r;
  }
  return { N, search, row, weightGap, get kept() { return rows.size; } };
}
