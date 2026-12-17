// R408. Compare graphics only after establishing that the same two desktop actions ran.
// Input: Play 263's expanded receipts and the original fixed-step 280h trace, not the walk.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const [folder, baseFile] = process.argv.slice(2);
const file = (name, hash) => {
  const bytes = readFileSync(name);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, name);
  return JSON.parse(bytes);
};
const base = file(baseFile, '4ba54b507cd194299c8ec217ce90094a7c547f9f224a2fe52a27aabad8722782');
const [off, on, darkOff, darkOn, questOff, questOn] = [
  ['trace-off', '2260ffea012b1ec9109050e82c283cf9f1f32e8f6692a595f54ca710da5f7e28'],
  ['trace-on', 'd71eab8633fbb952c2141b53986668f7718e135607f2845468094d8d9ae276ea'],
  ['trace-sil-off', '6d16d9f1e25a55de87ece248657342be7678ee5760253875214e9834d76a4f0a'],
  ['trace-sil-on', '2d996831aa599824e0581f2c47dce078ee840b217c7c278746ef95d3d31171db'],
  ['programs-quest-off', '216122cd6188165a373fd514d28205440f867ed38406f9959e0bf59f5e6a2471'],
  ['programs-quest-on', 'b860fbd1451c518267cc5792876761789bf15438de06aa845f72b40afe3611c0']
].map(([name, hash]) => file(join(folder, name+'.json'), hash));
const steps = [1, 2, 4, 46, 61, 62, 91];
const state = ({clock, extra, picture, sil, ...body}) => body;
const close = (a, b, eps = 1e-6) => assert(Math.abs(a-b) < eps, String(a)+' != '+b);
const products = {
  N3: {old:'shatter', shape:'bottle', index:1, height:[.3,.3], triangles:[480,144], material:'crock'},
  N7: {old:'clatter', shape:'tin', index:3, height:[.3377,.16], triangles:[200,140], material:'mopwood'}
};
function runCheck(t, enabled, sil) {
  assert.equal(t.revision, '3389bd703608889703f0360704653daae26ae45a');
  assert.equal(t.tree, '5380c83adb90ceb9a3e4231916fa7d4298f1a24e');
  assert.equal(t.hash, '7789d0d9d1fa5cefb3bf068a0375aebd5d0402aca4190dbf79d08c44576281ff');
  for (const k of ['tier','seed','size','initial','send','landing','stands','dt','bpr','wanted'])
    assert.deepEqual(t[k],base[k],k);
  assert.equal(t.shapes, String(+enabled)); assert.equal(t.sil, sil); assert(t.complete);
  assert.deepEqual(t.rows.map(r=>r.name),['still','run']);
  for (const [i,r] of t.rows.entries()) {
    const b = base.rows[i], current = r.snapshots;
    assert(r.complete); assert.deepEqual(r.errors,[]); assert.deepEqual(r.bad,[]);
    assert.equal(r.files, enabled ? 124 : 121);
    for (const k of ['keys','stand','result']) assert.deepEqual(r[k],b[k]);
    assert.deepEqual(current.map(s=>s.body),steps);
    assert.deepEqual(current.map(state),b.snapshots.map(state));
    const [offer,result,settled] = current.slice(-3);
    assert.match(offer.dom,/pick up bottles/); assert.equal(offer.holding,null);
    assert.equal(result.holding, i ? 'N7' : 'N3'); assert.equal(settled.holding,result.holding);
    close(Math.hypot(...offer.at.map((x,j)=>x-result.at[j])),i ? 4*t.dt : 0);
    for (const [j,s] of current.entries()) {
      assert.equal(s.extra.on,enabled);
      const target = off.rows[i].snapshots[j].extra;
      for (const [code,p] of Object.entries(products)) {
        const c = s.extra.copy[code], [m] = c.meshes;
        assert.equal(c.meshes.length,1); assert(m.visible && c.shown);
        assert.equal(c.kind,p.old); assert.equal(c.says,enabled ? p.shape : null);
        assert.equal(c.shape.shape,enabled ? p.shape : p.old);
        assert.equal(m.folded,enabled);
        assert.equal(m.material,'prop_'+p.material);
        assert.equal(Object.values(m.byShape).reduce((a,b)=>a+b,0),m.trianglesInMesh);
        // A search within a micrometre cannot match the first N7 carry:
        // even the nearest float32 x is farther away. The actual matrices
        // were not logged. Do not turn the later, looser matches into proof.
        const rounding=c.at.map(n=>Math.abs(n-Math.fround(n)));
        assert.equal(Math.max(...rounding)>=1e-6,code==='N7'&&s.stage==='carrying');
        if(code==='N7'&&s.stage==='carrying'){
          assert.equal(c.at[0],39.009619407771254);
          assert(rounding[0]>1e-6&&rounding.every(d=>d<1e-4));
          if(sil)assert.equal(m.instance,1);
        }
        // An unfiltered model still reports its full triangle count: that is not a match.
        if (!sil && code==='N7' && s.stage==='carrying') {
          assert.equal(m.instance,-1); assert.equal(m.shows,null);
          assert.equal(m.trianglesKept,enabled?0:200);
        } else {
          assert(Number.isInteger(m.instance) && m.instance>=0);
          assert.equal(m.shows,enabled ? p.index : null);
          assert.equal(m.trianglesKept,p.triangles[+enabled]);
          assert.equal(m.byShape[m.shows ?? 0],m.trianglesKept);
          close(m.box[1][1]-m.box[0][1],p.height[+enabled]);
        }
        close(c.shape.height,p.height[+enabled]);
        for (const k of ['at','turn']) assert.deepEqual(c[k],target.copy[code][k]);
        if (s.holding===code) close(s.hand.at[1]-c.at[1],p.height[0]/2);
        if (sil) {
          const v = s.sil[code];
          assert.equal(v.restored,0);
          if (s.holding===code || s.stage==='offer') {
            assert(v.item.pixels>0);
            if (s.holding===code) assert(v.item.meanLight>0 && v.item.meanLight<14);
            else assert(v.item.meanLight>40);
          }
        }
      }
      const f=s.extra.frame, a=target.frame;
      for (const k of ['calls','geometries','textures']) assert.equal(f[k],a[k]);
      assert.equal(f.shadow.calls,a.shadow.calls);
      assert.equal(f.triangles-a.triangles,enabled ? 17192 : 0);
      assert.equal(f.shadow.triangles-a.shadow.triangles,enabled ? 8596 : 0);
      assert.equal(f.vertexBytes-a.vertexBytes,enabled ? 82612 : 0);
      assert.equal(f.programs-a.programs,enabled ? 2 : 0);
    }
    if (sil) assert.equal(current[1].sil.N7.item.box[1],0);
  }
}
function programs(before,after,quest) {
  const [a,b]=[before,after].map((rows,i)=>{
    const keys = new Map(rows.map(r=>[r.key,r.users]));
    assert.equal(keys.size,rows.length);
    assert.equal(keys.size,quest ? [365,390][i] : [46,48][i]);
    return keys;
  });
  const groups = {};
  for (const [t,u,sign] of [[b,a,'+'],[a,b,'-']]) for (const [key,users] of t) {
    if (u.has(key)) continue;
    let family;
    if (key.endsWith(',copy-fold')) {
      assert.equal(sign,'+');
      assert.deepEqual([...users].sort(),['clang metal','clatter mopwood','shatter crock']
        .map(n=>(quest?'depth:':'')+'copies: '+n+' | MeshDepthMaterial'));
      family='shadow';
    } else {
      assert(key.endsWith(sign==='+' ? ',fold+copy-air' : ',copy-air'));
      assert.equal(users.length,1);
      const m=users[0].match(/^copies: (?:clang|clatter|shatter) (\w+) \| prop_\1$/);
      assert(m,users[0]); family=m[1];
    }
    const group=sign+family; groups[group]=(groups[group]??0)+1;
  }
  const n=quest ? 8 : 1;
  assert.deepEqual(groups,{'+shadow':quest?9:1,'+metal':n,'+mopwood':n,'+crock':n,'-mopwood':n,...(quest?{}:{'-crock':1})});
  return groups;
}
assert.equal(base.revision,'713e0d46b1b9a1b606e3374610324380997e60c8');
for (const [idx,t] of [off,on,darkOff,darkOn].entries()) runCheck(t,!!(idx%2),idx>=2);
for (const [i,p] of [questOff,questOn].entries()) {
  assert.equal(p.tier,'quest');assert.equal(p.shapes,String(i));assert(p.done);assert.deepEqual(p.errors,[]);
  assert.equal(p.on,!!i);assert.match(p.lines,/COMMIT +3389bd70/);
  assert.match(p.lines,/draw calls 185 of 200 under/);
  assert(p.lines.includes('triangles '+['496,845','522,633'][i]+' of 1,300,000'));
  assert.equal(p.built.programs,p.programs.length);
}
console.log('Quest graphics, changed program keys by user:',programs(questOff.programs,questOn.programs,true));
const changes=[];
for (const [a,b] of [[off,darkOff],[on,darkOn]]) for (let i=0;i<2;i++) {
  const rows=a.rows[i].snapshots, next=b.rows[i].snapshots;
  const changed=rows.filter((v,j)=>v.picture.sha!==next[j].picture.sha).map(s=>s.stage);
  for (const s of changed) assert(['carrying','flight','result'].includes(s));
  changes.push(changed);
}
for (const [a,b] of [[off,on],[darkOff,darkOn]]) for (let i=0;i<2;i++)
  programs(a.rows[i].programs,b.rows[i].programs,false);
console.log('Non-identical PNG hashes across passes (off still/run; on still/run):',changes);
for (const t of [darkOff,darkOn]) for (const r of t.rows) {
  const [offer,result]=r.snapshots.slice(4);
  console.log(t.shapes,r.name,'N3 offered; held',result.holding,'floor/held mean incl. shadow',
    offer.sil[result.holding].item.meanLight,result.sil[result.holding].item.meanLight);
}
// Numeric and semantic checks above must catch wrong comparisons even behind a new manifest.
for (const damage of [
  s=>{s.at[0]+=.05;},s=>{s.extra.copy.N7.meshes[0].shows=1;},s=>{s.holding='N3';},
  s=>{s.extra.frame.triangles--;}, s=>{s.extra.copy.N7.at[1]+=.01;},s=>{s.sil.N3.restored=1;}
]) {
  const bad=structuredClone(darkOn);damage(bad.rows[1].snapshots[5]);
  assert.throws(()=>runCheck(bad,true,true),assert.AssertionError);
}
console.log('R408 VERIFIED: 56 matched body stages; 108/112 mesh instances located (4 unresolved first carries); 56 hide/restore records; 6 damaged copies rejected.');
console.log('First tin carry x: minimum float32 error in metres',Math.abs(39.009619407771254-Math.fround(39.009619407771254)),'not a recovered matrix.');
