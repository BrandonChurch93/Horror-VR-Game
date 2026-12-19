// Lead 967, R475. Keep the height sweep, the pose replay and the actual
// standing game separate. A pass in any one is insufficient for the others.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {digest,sha} from './locker-night.mjs';
import {cast,hz,keySteps,C,map,rules} from './catch-routes.mjs';
import {progress} from './catch-poses.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {analyse} from './lamp-jaw-shape.mjs';
import {replay} from './lamp-jaw-reset.mjs';
import {hit,modes} from './lamp-jaw-route.mjs';
import {releases} from './lamp-clear-check.mjs';
import {builds} from './lamp-approach-check.mjs';

const eq=assert.deepEqual;
const approach=process.argv[2]==='--approach';
const [task,base,trial,...args]=process.argv.slice(approach?3:2);
assert((['grid','other','standing','starts'].includes(task)||approach&&task==='placed')&&trial);
const {a,b}=approach?builds(base,trial):releases(base,trial);

const id=r=>r.who+' '+r.part;
const bad=r=>!!(r.stepsNearer||r.stepsInside||r.stepsCut||r.nearest<.05||r.deep!==null&&r.deep<.05);
function sweep(file,low,old){
  const bytes=read(file),{rows,smaller,...grid}=JSON.parse(bytes);
  if(old&&!approach)eq(sha(bytes),low?'dc84fbb159fcbe8ddeae4212b7b8f853d47e6d9084b9bd57c04c737d01aafcfa'
    :'8f54c2a990b98619441ed7b9bc116de3ee297d4282fd20289e96d9b0aa3bd1bd');
  else if(!approach||old)eq(sha(bytes),low?'f5757b48df763c6159c56973c4766c5c3055217af8d874d835c1c0f242a6a868'
    :'a81a8c29b5f517a22e055f72778af11c432740a67918a2359dc1c69877394e23');
  eq(grid,{least:.05,far:'0.4,0.7,1.0,1.5',eye:low?'1.2,1.62,1.7,1.95':'1.62,1.7',
    view:55,fine:2,stepsASecond:hz,lastStep:keySteps.cut});
  eq(rows.length,28);eq(new Set(rows.map(id)).size,rows.length);
  eq(smaller.map(s=>s.part),['lamp jaw','lamp stalk','listener jaw']);
  for(const r of rows){
    assert(cast.includes(r.who)&&Number.isFinite(r.nearest)&&r.nearest>=0);
    assert(r.deep===null||Number.isFinite(r.deep));
    for(const field of ['stepsNearer','stepsInside','stepsCut'])eq(typeof r[field],'string');
  }
  const failures=rows.filter(bad);
  const lamp=rows.filter(r=>r.who==='lamp'),others=rows.filter(r=>r.who!=='lamp');
  eq(lamp.length,11);
  const min=(rows,k)=>Math.min(...rows.map(r=>r[k]??Infinity));
  console.log('Grid',file,sha(bytes),failures.length?'FAIL':'PASS','flags',JSON.stringify(failures.map(id)),
    'lamp minimum distance and forward depth',min(lamp,'nearest'),min(lamp,'deep'));
  for(const r of lamp.filter(r=>['head','body','neck','mouth','maw'].includes(r.part)))
    console.log('Lamp',r.part,r.nearest,r.deep,'cut',r.stepsCut||'none','inside',r.stepsInside||'none');
  eq(failures.map(id).sort(),old&&low&&!approach?['lamp body','lamp head','lamp neck']:[]);
  for(const r of failures)eq([r.at.eye,r.deepAt.eye],[1.2,1.2]);
  return {hash:sha(bytes),others,names:rows.map(id).sort(),smaller,lamp};
}
if(task==='grid'){
  eq(args.length,4);eq(new Set(args).size,4);
  for(const pkg of [a,b])eq(sha(pkg.site.read('tools/eyeclear.mjs')),
    '51db96e1f07fe2b4086c6b309b2af9a7d1a39895a5450e7819c1f66c1c2efd03');
  for(const [i,low] of [true,false].entries()){
    const l=sweep(args[2*i],low,true),r=sweep(args[2*i+1],low,false);
    eq(l.names,r.names);eq(l.others,r.others);
    if(approach){
      // R476. The four ranges are synthetic starts, not the run at
      // the dock. Keep both tables and print every changed minimum.
      for(const u of l.lamp){
        const v=r.lamp.find(q=>q.part===u.part);
        if(digest(u)!==digest(v))console.log('Changed part',low?'four':'standing',u.part,
          u.nearest,v.nearest,u.deep,v.deep);
      }
      eq(l.smaller.filter(s=>!s.part.startsWith('lamp ')),r.smaller.filter(s=>!s.part.startsWith('lamp ')));
      console.log('Grid pair',l.hash,r.hash,JSON.stringify(r.smaller));
      continue;
    }
    // Keeping the body back also leaves the low player's lamp less
    // contracted. It must be the only change to the joint-scale table.
    if(low){
      eq([l.smaller[1].smallest,r.smaller[1].smallest],[.032,.141]);
      eq(r.smaller,l.smaller.map((z,j)=>j===1?{...z,smallest:.141}:z));
    }else eq(l.smaller,r.smaller);
    const changed=[];
    for(const u of l.lamp){
      const v=r.lamp.find(q=>q.part===u.part);
      if(digest(u)===digest(v))continue;
      changed.push(u.part);
      assert(v.nearest>=u.nearest);
      // Depth is reported only for parts close to the eye. A null
      // after a number is not a depth gain; check the distance instead.
      if(v.deep===null)assert(v.nearest>=.2);
      else assert(u.deep!==null&&v.deep>=u.deep);
      console.log('Minimum change',low?'four':'standing',u.part,u.nearest,v.nearest,u.deep,v.deep);
    }
    eq(changed.sort(),(low?['head','body','neck','n2','mouth','arms 0','arms 1','legs 0','legs 1']:
      ['head','body','neck','n2','arms 0','arms 1','legs 1']).sort());
  }
  console.log('GRID VERIFIED');
}

// A standing sweep is not an equality test on a standing walk. Identify
// exactly which synthetic starts change. Never infer this from the nearest
// point in a table: the minimizing frame need not be the same frame.
if(task==='starts'&&approach){
  eq(args.length,0);
  const {starts}=await import('./lamp-approach-starts.mjs');
  await starts(a,b);
}
if(task==='placed'){
  eq(args.length,0);
  const {placed}=await import('./lamp-approach-starts.mjs');
  const prev=await placed(a),now=await placed(b);
  eq(prev.rows.length,now.rows.length);
  const sameInputs=t=>t.rows.map(({warm,h,far,view,k,side})=>[warm,h,far,view,k,side]);
  eq(sameInputs(prev),sameInputs(now));
  eq(prev.flags.length,0);eq(prev.again.length,0);
  eq(now.flags.length,0,'new intersection on a placed start');
  eq(now.again.length,0,'unstable when redrawn');
  console.log('PLACEMENT VERIFIED',digest([prev,now]));
}
if(task==='starts'&&!approach){
  eq(args.length,0);
  const pair=[];
  for(const pkg of [a,b]){
    const {buildCreatures}=await pkg.site.load('src/creatures/standins.js');
    const group=buildCreatures(map,rules),rig=group.rigs[1],nodes=[];
    rig.root.traverse(o=>nodes.push(o));
    pair.push({group,rig,nodes});
  }
  const [left,right]=pair;
  eq(left.nodes.map(o=>[o.name,o.type]),right.nodes.map(o=>[o.name,o.type]));
  const rows=[],fine=2;
  for(const far of [.4,.7,1,1.5]){
    const delta=[],moved=new Set(),cases=[];
    let samples=0;
    for(const warm of [0,37,173,409,911])for(const h of [1.62,1.7])for(const weave of [C.weave,C.weaveHeadset??C.weave]){
      const from=[10,10-far],eye=[10,h,10],at=v=>cast.map((_,i)=>i===1?
        {awake:true,mode:'chase',lit:false,x:10,z:10-far,vx:0,vz:v}:
        {awake:false,mode:'wait',lit:false,x:0,z:0,vx:0,vz:0});
      const yaw=Math.atan2(-(from[0]-eye[0]),-(from[1]-eye[2]))+Math.PI;
      for(const {group} of pair){
        group.reset();for(let i=0;i<warm;i++)group.step(at(1.5),null);
      }
      let changes=0;
      for(let n=0;n<=fine*keySteps.cut;n++){
        const k=n/fine,t=k/hz,{u,lit,shake}=progress(1,t);
        for(const {group,rig} of pair){
          if(n%fine===0)group.step(at(0),null);
          group.lunge(1,from,eye,yaw,u,shake,lit,weave,Math.min(1,t/(C.turn*.5)));
          rig.root.updateWorldMatrix(true,true);
        }
        samples++;
        const dz=left.rig.root.position.z-right.rig.root.position.z;
        if(dz!==0){
          assert(dz>0&&k<C.turn*.5*hz,'later or closer at '+[far,h,warm,k,dz]);
          delta.push(dz);moved.add(k);changes++;
        }
        for(const [j,m] of left.nodes.entries()){
          const other=right.nodes[j];
          // The close standing controls may move the entire rig along
          // the approach line only. No joint or draw-state changes.
          eq(m.visible,other.visible);
          if(!j&&dz){
            const q=m.matrix.toArray();q[14]=other.position.z;eq(q,other.matrix.toArray());
          }else assert(m.matrix.equals(other.matrix),'joint '+[far,h,warm,k,j]);
          if(!dz)assert(m.matrixWorld.equals(other.matrixWorld),'world '+[far,h,warm,k,j]);
        }
      }
      cases.push([warm,h,weave,changes]);
    }
    const row={far,samples,cases:cases.length,changed:delta.length,starts:cases.filter(c=>c[3]).length,
      offsets:[...moved].sort((x,y)=>x-y),maxShift:Math.max(0,...delta)};
    rows.push(row);
    eq(row.samples,row.cases*(keySteps.cut*fine+1));
    console.log('Standing starts',JSON.stringify(row));
    eq(Boolean(delta.length),far<1);
  }
  console.log('STARTS VERIFIED',digest(rows));
}

if(task==='other'){
  eq(args.length,0);
  const left=await replay(a),right=await replay(b);
  eq(left.cases.length,9);
  for(const [i,c] of left.cases.entries()){
    const r=right.cases[i];
    eq(c,r,'motion or rule change in seed '+c.seed);
    console.log('Guard',c.who,c.seed,keySteps.cut,c.all,c.night);
  }
  for(const who of cast){
    const subset=right.cases.filter(v=>v.who===who);eq(subset.length,3);
    const count=new Set(subset.map(c=>c.all)).size;
    console.log('Distinct motions',who,count,'in',subset.length,'controls');
  }
  eq(left,right);
  const jaw=right.cases.find(c=>c.seed===7);
  eq(jaw.frames.shapes,66);assert(right.idle.opening[0]>0);
  eq(right.after.length,14);
  assert(right.after.every(t=>t.reset&&t.shape));
  const stale=right.after.filter(t=>t.changed);
  eq(stale.length,12);assert(stale.every(t=>t.carried&&t.changed===hz));
  console.log('Interrupted',right.after.length,'clean jaw resets; stale neck turns',stale.length,
    'shift mm first and last',...[t=>t.mm,t=>t.last].map(fn=>Math.max(...stale.map(fn))));
  console.log('NINE CONTROLS VERIFIED',digest(right));
}

if(task==='standing'){
  const [old,now,...keys]=args;assert(old&&now&&old!==now);
  const report=[];
  for(const key of keys.length?keys:modes){
    const l=await visit(a,old,key),r=await visit(b,now,key);
    const x=await analyse(a,l),y=await analyse(b,r);
    for(const k of ['key','size','query','p','entry','device','end','parts','frames'])
      eq(digest(l.r[k]),digest(r.r[k]),key+' '+k);
    for(const k of ['version','card'])eq(l.r.identity[k],r.r.identity[k]);
    for(const k of ['graph','path','end','steps','batches','cut','offsets','pictures'])eq(l.info[k],r.info[k]);
    for(const [k,rgb] of l.pictures)assert(rgb.equals(r.pictures.get(k)),key+' shot '+k);
    eq(x.record,y.record);eq(x.summary,y.summary);
    const {summary:s}=y;
    assert(s.poses>1&&s.contact.m.opening>0&&s.contact.k===hit);
    for(const k of ['seen','open','bounded'])eq(s[k],s.full);
    const eyes=s.contact.eyes.map(c=>[c.mask.target.visible,c.mask.interior.visible,c.mask.span.columns]);
    console.log('Standing',key,'frames',s.frames,'eyes',s.views,'full',s.full.length,'matched images',
      r.pictures.size,'opening',s.contact.m.opening,'contact lip, interior and columns',JSON.stringify(eyes));
    console.log('Standing archives',key,l.info.archive,r.info.archive,s.history);
    report.push([key,l.info.archive,r.info.archive,s.history]);
  }
  console.log('STANDING VERIFIED',digest(report));
}
a.site.clean();b.site.clean();
