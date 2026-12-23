// R639 experiment C, VR 544. Restore only its exact, local Git objects.
// This is not a game import, a patch of the working tree or a branch update.
// Run at the root of a clone with full history: node tools/lib/repair-line-fixture.mjs
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,realpathSync,rmSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {delivery,game} from './repair-line-id.mjs';
const {records,owner,paths,blobs,expectedTree}=delivery,eq=assert.deepStrictEqual;
const changes=[
  "diff --git a/src/xr/index.js b/src/xr/index.js",
  "index 76ec00a..9cc1337 100644",
  "--- a/src/xr/index.js",
  "+++ b/src/xr/index.js",
  "@@ -345,0 +346,2 @@ export function installXR(o) {",
  "+      // (R639) for words.dock: the game's tablet as this picture draws it, while the focus is an open fault and the line shown is the body's own (its words and the seconds left); else none",
  "+      words.dockAt(XR.words.dock && fNow?.kind === 'job' && fNow.left > 0 && !!w.prompt && w.prompt === gb.state.prompt ? tabletDock() : null);",
  "@@ -436,0 +439,15 @@ export function installXR(o) {",
  "+  // (R639) The game's tablet for the prompt's dock (words.js), or null where it is not drawn or there are not two eyes. slab: the eight corners of its slab in the world, WHERE IT IS WHEN WHOLLY RAISED in what holds it now (words.dock.raised), so that the lowering carries no words down over a hand or a lever;",
  "+  // head: the middle of the two eyes; whole(points, lim): is each of these points of the world in front of both eyes and within `lim` of the middle of each one's picture (1 is the picture's edge)?",
  "+  // The eyes are this picture's own: the session's views (three.js has their place in the floor space by now) under the rig as it was just stood. Read only: nothing of the game's is moved",
  "+  const _dk = new THREE.Vector3(), _dh = new THREE.Vector3(), _dv = [new THREE.Matrix4(), new THREE.Matrix4()], _dm = new THREE.Matrix4(), _dq = new THREE.Quaternion();",
  "+  function tabletDock() {",
  "+    const t = G.tablet.group, slab = t.children[0], q = slab?.geometry?.parameters, cams = renderer.xr.getCamera().cameras;",
  "+    if (!q || !t.visible || !t.parent || cams.length !== 2) return null;",
  "+    t.parent.updateWorldMatrix(true, false); slab.updateMatrix(); _dm.compose(_dk.fromArray(XR.words.dock.raised), _dq.identity(), t.scale).premultiply(t.parent.matrixWorld);",
  "+    const corners = [];",
  "+    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) corners.push(_dk.set((sx * q.width) / 2, (sy * q.height) / 2, (sz * q.depth) / 2).applyMatrix4(slab.matrix).applyMatrix4(_dm).toArray());",
  "+    _dh.set(0, 0, 0);",
  "+    cams.forEach((c, i) => { _dv[i].multiplyMatrices(session.rig.matrixWorld, c.matrix); _dh.add(_dk.setFromMatrixPosition(_dv[i])); _dv[i].invert(); });",
  "+    const whole = (points, lim) => points.every((p) => cams.every((c, i) => { _dk.fromArray(p).applyMatrix4(_dv[i]); if (!(_dk.z < 0)) return false; _dk.applyMatrix4(c.projectionMatrix); return Math.abs(_dk.x) <= lim && Math.abs(_dk.y) <= lim; }));",
  "+    return { slab: corners, head: _dh.multiplyScalar(0.5).toArray(), whole };",
  "+  }",
  "diff --git a/src/xr/numbers.js b/src/xr/numbers.js",
  "index 644c552..4b432aa 100644",
  "--- a/src/xr/numbers.js",
  "+++ b/src/xr/numbers.js",
  "@@ -480,0 +481,6 @@ export const XR = {",
  "+    // (R639, the lead, Dec 23; a trial) dock: while the game's tablet is drawn and the prompt is the body's own line for an open fault (its words and the seconds left), the prompt's one board stands just over the",
  "+    // tablet's slab where that is when wholly raised (`raised`: its place in what holds it, m: the game's own LOW and AWAY, src/game/tablet.js), square to the head. The raise and the lowering do not carry the board: it stands there from the first picture the tablet is drawn in to the last, whatever the fault. Nothing is written twice. gap: m between that slab's highest corner, as the head sees it, and the board's foot.",
  "+    // The board is drawn smaller by as much as it is nearer than prompt.far, so it is no less wide to the eye than any prompt's board where that is put down. It takes the place only while all four of its corners are within `inside` of the",
  "+    // middle of both eyes' pictures (1 is a picture's edge), and keeps it until one is past `out`; else, and when the tablet is gone, it is put down afresh in its usual place. null: no dock, as before R639.",
  "+    // WORKED OUT, not seen in a headset: these are a first trial's numbers",
  "+    dock: { gap: 0.01, inside: 0.94, out: 1, raised: [0, -0.02, -0.26] },",
  "diff --git a/src/xr/words.js b/src/xr/words.js",
  "index dcd612f..6139d5b 100644",
  "--- a/src/xr/words.js",
  "+++ b/src/xr/words.js",
  "@@ -84,0 +85,2 @@ export function makeWords({ scene }) {",
  "+  let dockIs = null;    // (R639) the game's tablet for the prompt, as index.js finds it in this picture: { slab: its eight corners, head: the middle of the eyes (both in the world), whole(points, lim) }, or null",
  "+  const dockAt = (d) => { dockIs = W.dock && d ? d : null; };",
  "@@ -140,0 +143,23 @@ export function makeWords({ scene }) {",
  "+  // (R639) The prompt on the tablet: the board stands just over the slab's highest corner as the head sees it (W.dock.gap between), at that corner's range, square to the line from the head, and is drawn",
  "+  // smaller by as much as it is nearer than `far` (no prompt's board is put down nearer, whatever its height: R628's stands higher), so its letters are never smaller to the eye. Up and down are told in the upright plane through the head and the",
  "+  // slab's middle: the slab's top edge and the board's foot both lie across it, at one range, so the one stays under the other for either eye. Answers false, and moves nothing, where the head looks straight",
  "+  // down or up at the slab, or where the board so placed is not whole in both eyes (d.whole: within W.dock.inside to take the place, W.dock.out to keep it)",
  "+  const _f = new THREE.Vector3(), _r = new THREE.Vector3(), _u = new THREE.Vector3(), _g = new THREE.Vector3(), _c = new THREE.Vector3(), _b = new THREE.Matrix4();",
  "+  function putAtDock(board, n, d) {",
  "+    const D = W.dock, h = d.head, N = n.far, mid = [0, 1, 2].map((k) => d.slab.reduce((t, p) => t + p[k], 0) / d.slab.length);",
  "+    _f.set(mid[0] - h[0], mid[1] - h[1], mid[2] - h[2]).normalize(); _r.set(-_f.z, 0, _f.x);",
  "+    if (!(_r.lengthSq() > 1e-6)) return false;",
  "+    _r.normalize(); _u.crossVectors(_r, _f);",
  "+    let top = -Infinity, range = 0;",
  "+    for (const p of d.slab) { _c.set(p[0] - h[0], p[1] - h[1], p[2] - h[2]); const a = _c.dot(_f), v = _c.dot(_u), e = Math.atan2(v, a); if (e > top) { top = e; range = Math.hypot(a, v); } }",
  "+    const tilt = top + D.gap / range + Math.atan(n.height / (2 * N)), s = range / N, wide = n.width * s, high = n.height * s;",
  "+    if (!(range > 0 && tilt < Math.PI / 2)) return false;",
  "+    _g.copy(_f).multiplyScalar(Math.cos(tilt)).addScaledVector(_u, Math.sin(tilt));            // from the head to the board's middle",
  "+    _u.multiplyScalar(Math.cos(tilt)).addScaledVector(_f, -Math.sin(tilt));                    // the board's own up",
  "+    _c.set(h[0], h[1], h[2]).addScaledVector(_g, range);",
  "+    const corner = (sx, sy) => [_c.x + (sx * _r.x * wide + sy * _u.x * high) / 2, _c.y + (sx * _r.y * wide + sy * _u.y * high) / 2, _c.z + (sx * _r.z * wide + sy * _u.z * high) / 2];",
  "+    if (!d.whole([corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)], board.docked ? D.out : D.inside)) return false;",
  "+    board.mesh.position.copy(_c); board.mesh.quaternion.setFromRotationMatrix(_b.makeBasis(_r, _u, _g.negate())); board.mesh.scale.set(s, s, 1);",
  "+    board.yaw = Math.atan2(_g.x, _g.z); board.at = [h[0], h[2]]; board.placed = true; board.wall = -1; board.spot = -1; board.size = [wide, high];",
  "+    return true;",
  "+  }",
  "@@ -177,0 +203,4 @@ export function makeWords({ scene }) {",
  "+    // (R639) on the tablet while index.js finds it there (dockAt) and the board has that place whole; leaving it, the board is put down afresh in front of the head. small.docked says which, for the check",
  "+    const docked = !shell && !!dockIs && small.mesh.visible && putAtDock(small, W.prompt, dockIs);",
  "+    if (small.docked && !docked) small.placed = false;",
  "+    small.docked = docked; if (docked) return;",
  "@@ -200 +229 @@ export function makeWords({ scene }) {",
  "-  return { frame, hide, offCamera, state, where, aside, boards: { big, small } };",
  "+  return { frame, hide, offCamera, state, where, aside, dockAt, boards: { big, small } };",
  ""
].join('\n');

const root=resolve('out/work');
mkdirSync(root,{recursive:true});eq(realpathSync(root),root);
const work=mkdtempSync(join(root,'repair-line-C-'));
const env={...process.env,GIT_INDEX_FILE:join(work,'index')};
const git=(args,input)=>execFileSync('git',args,{env,encoding:'utf8',input}).trimEnd();
try{
  eq(git(['rev-parse','--show-toplevel']),process.cwd());
  eq(git(['rev-parse',records+'^{commit}']),records);
  const cap=JSON.parse(git(['show',records+':config/showcase.json'])).repo.maxFileMb*1e6;
  git(['read-tree',records]);
  git(['apply','--unidiff-zero','--cached','--check','-'],changes);
  git(['apply','--unidiff-zero','--cached','-'],changes);
  git(['diff','--cached','--check',records]);
  eq(git(['diff','--cached','--name-only',records]).split('\n'),paths);
  for(const [i,file] of paths.entries()){
    eq(git(['rev-parse',':'+file]),blobs[i]);
    assert(+git(['cat-file','-s',':'+file])<cap);
  }
  eq(git(['write-tree']),expectedTree);
  // Replay the original author and committer headers from this trial's base.
  const header=git(['cat-file','commit',records]).split('\n\n')[0].split('\n');
  const identities=['author','committer'].map(k=>{
    const line=header.find(l=>l.startsWith(k+' '));
    assert(line&&/ \d+ [+-]\d{4}$/.test(line));
    return line.replace(/ \d+ [+-]\d{4}$/,' 1798058826 -0700');
  });
  const trailer='Co-authored-by: Perplexity <noreply@perplexity.ai>';
  function restore(expected,parents,subject){
    const body=['tree '+expectedTree,...parents.map(k=>'parent '+k),...identities,'',subject,'',trailer,''].join('\n');
    for(const args of [[],['-w']])eq(git(['hash-object','-t','commit',...args,'--stdin'],body),expected);
    eq(git(['cat-file','commit',expected]),body.trimEnd());
  }
  restore(owner,[records],"xr: the prompt stands over the tablet while a repair's seconds are up (R639 trial)");
  restore(game,[records,owner],"R639: keep the unfinished repair separate from the moving camera tablet");
  console.log('Reconstructed private trial objects',owner,game,expectedTree);
}finally{
  rmSync(work,{recursive:true,force:true});
}
