// R711. Resolve projected samples against the actual room at the
// controller's head poses. This is geometry only, not a game capture.
// node tools/lib/splinter-views.mjs out/work/<trial>
import ok from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Quaternion} from 'three';
import {setup} from './splinter-hook.mjs';
const eq=ok.deepStrictEqual;
export const first=11528;
const marks=[[11519,11519],[11527,11534],[11528,11536],[11535,11550],[11546,11572],[11555,11590]];
const reference=[[2611,2558,997,996],[4633,4359,1181,1178],[18,213,225,230],[0,0,0,0]];

// Copy one sample from the posed, merged buffers. Preserve part labels
// for the depth test, UVs from the original GLB for the work light.
function movie(s,scene,height,gravity,hz){
  const target=new Map(scene.groups[3].map(p=>[p.piece+'__'+p.surface,p]));
  const point=new Vector3(),normal=new Vector3(),spans=[];
  for(const b of s.batches){
    for(const span of b.spans){
      const {name,first,last}=span,key=name+'__'+b.mesh.userData.part,p=target.get(key);
      eq(p.pts.length,last-first);ok(target.delete(key));
      spans.push({first,p,xyz:b.xyz,ns:b.ns});
    }
  }
  eq(target.size,0);
  return delta=>{
    ok(Number.isFinite(delta));
    if(delta<0)return 2;
    s.pose(delta/hz,height,gravity);
    for(const {first,p,xyz,ns} of spans)for(let i=0;i<p.pts.length;i++){
      const row=p.pts[i];
      point.fromBufferAttribute(xyz,first+i).applyMatrix4(s.mat).toArray(row);
      normal.fromBufferAttribute(ns,first+i).transformDirection(s.mat).toArray(row,3);
    }
    return 3;
  };
}

export async function measure(root){
  await setup(root);
  const {rig}=await import('./splinter-check.mjs');
  const {meshes,raster,count,room,x,z}=await import('./vessel-raster.mjs');
  const {fixture}=await import('./vessel-load.mjs'),{eye}=await import('./vessel-views.mjs');
  const {pullPlan}=await import('./amphora-inputs.mjs'),{follow}=await import('./dock-handoff.mjs');
  const {turn,compare}=await import('./splinter-glance.mjs');
  const {map,hz,rules,hash}=await import('./listener-walk.mjs');
  const {instrument}=await fixture(root,true),s=await rig(root),scene=await meshes(root);
  const index=map.noise.findIndex(n=>n.code==='N22'),height=map.noise[index].on;
  eq([hz,height,index],[60,.9,21]);
  const pose=movie(s,scene,height,rules.hand.gravity,hz);
  // Fill the gaps between recorded controller packets by feeding the
  // unchanged held position to each simulation step. Require exact
  // agreement with the original route including rule inputs and events.
  function visit(id,dense,plan=pullPlan(id)){
    const rows=[],headAt=new Map(),heads=new Map(),feet=new Map();
    const steps=id==='soft'?marks.map(p=>p[1]):Array.from({length:hz+10},(_,i)=>i+first-9);
    let group;
    for(const [i,row] of plan.rows.entries()){
      const {k}=plan.timeline[i];
      if(dense&&k>first-9&&k-row.n<first+2*hz){
        for(let n=1;n<=row.n;n++){
          rows.push({...row,n:1});headAt.set(k-row.n+n,row.head);
        }
      }else{rows.push(row);headAt.set(k,row.head);}
    }
    const env=instrument((body,g,slots)=>{
      const k=body.state.steps;
      if((k>=first-1&&k<=first+2*hz)||k===plan.door){
        ok(!feet.has(k));feet.set(k,[body.state.x,body.state.z]);
      }
      if(!steps.includes(k))return;
      const h=headAt.get(k),split=id==='slow'&&k>=first;
      const head=new Matrix4().compose(new Vector3(...h.slice(0,3)),
        new Quaternion(...h.slice(3)).normalize(),new Vector3(1,1,1)).premultiply(group.matrixWorld);
      eq([body.state.phase,body.state.torch,g.drawn(index)],['free',false,split?'broken':'standing']);
      const slot=slots.find(v=>v.code===(split?'N22/broken':'N22'));
      const model=new Matrix4();slot.both[0].getMatrixAt(slot.k,model);
      eq(model.elements.slice(12,15),[x,split?0:height,z].map(Math.fround));
      if(split){
        eq(body.makers[index].crackStep,first);
        s.pose((k-first)/hz,height,rules.hand.gravity);
        for(const [j,m] of slot.both.entries()){
          eq(m.geometry.attributes.position.array,s.batches[j].xyz.array,'position at '+k);
          eq(m.geometry.attributes.normal.array,s.batches[j].ns.array,'normal at '+k);
        }
      }
      ok(!heads.has(k));heads.set(k,head);
    });
    const makeHands=o=>{group=o.rig;return env.api.makeHands(o);};
    const {inputs,track,phases,beats,end,commands}=follow({...env,api:{...env.api,makeHands}},rows);
    if(!dense)eq(commands,plan.commands);
    if(dense||id==='soft')eq([...heads.keys()],steps);
    const outcome=beats.map(({step,input,witness:w,events,sounds,phase})=>({
      step,phase,bumps:input.bumps,hide:input.hide,events,cues:sounds.map(x=>x.what),
      listener:[w.mode,w.node,w.at,w.heard,w.hidden,w.entering]
    }));
    return {heads,feet,outcome,end,route:hash({inputs,track,beats,phases,end})};
  }
  const walk=visit('slow',true),plain=visit('slow',false),quiet=visit('soft',false);
  eq(walk.route,plain.route);
  for(const [k,h] of plain.heads)ok(h.equals(walk.heads.get(k)));
  const camera=(k,i)=>eye(walk.heads.get(k),i);
  const sample=(obj,c)=>raster(c,320,320,scene.groups[obj],scene.arch);
  const controls=[];
  for(const [i,[k,other]] of marks.entries()){
    const a=walk.heads.get(k),b=quiet.heads.get(other);
    const diff=Math.hypot(...a.elements.map((n,j)=>n-b.elements[j]));
    ok(diff<1e-6);
    const old=[0,1].flatMap(g=>[0,1].map(j=>count(sample(g,eye(g?a:b,j))).footprint));
    if(i>=2)eq(old,reference[i-2]);
    const intact=[0,1].map(j=>count(sample(2,eye(b,j))).seen);
    controls.push({k,other,diff,old,intact});
  }
  const data=[],seam=[];
  for(const k of walk.heads.keys()){
    const group=pose(k-first);
    const sides=[0,1].map(i=>{
      const c=camera(k,i),test=sample(group,c),visible=count(test);
      if(k===first){
        const prior=sample(2,c);let shape=0,paint=0;
        for(let j=0;j<test.ids.length;j++){
          const a=test.materials[test.ids[j]],b=prior.materials[prior.ids[j]];
          if(!!a?.obj!==!!b?.obj)shape++;
          if((a?.surface==='print')!==(b?.surface==='print'))paint++;
        }
        seam.push({shape,paint});
      }
      return visible;
    });
    data.push({k,sides});
    if(marks.some(([v])=>v===k)||[3,12,15,21,24,28,36,48,60].includes(k-first)){
      console.log('Step',k,...sides.map(r=>[r.footprint,r.seen,r.paint,Object.keys(r.pieces).length].join(':')));
    }
  }
  const last=[0,1].map(i=>data.findLast(r=>r.sides[i].seen>0)?.k);
  const both=data.filter(r=>r.k>=first&&r.sides.every(s=>s.seen>0)).map(r=>r.k);
  const atHunt=data.find(r=>r.k===first+7).sides;
  console.log('At switch',JSON.stringify(seam),'last',last,'paired',both.length);
  console.log('At hunt',JSON.stringify(atHunt));
  const report={route:walk.route,quiet:quiet.route,controls,seam,data,last,both};
  console.log('Stereo summary',hash(report),'steps',data.length,'old footprints checked',reference.flat().length);
  eq(data.length,70);eq(seam,[{shape:0,paint:0},{shape:0,paint:0}]);
  ok(atHunt.every(r=>r.seen>0&&r.paint>0));
  const plan=turn(first),glance=visit('slow',true,plan);
  const extra=compare(first,plan,walk,glance);
  const look=(k,i)=>eye(glance.heads.get(k),i);
  extra.data=[];
  for(const k of glance.heads.keys()){
    const group=pose(k-first);
    const sides=[0,1].map(i=>count(sample(group,look(k,i))));
    if(k<=first)eq(sides,data[k-first+9].sides);
    ok(sides.every(s=>s.seen>0),'lost pot on look back at '+k);
    if([7,21,27,28,35,36,42,45,54,58,60].includes(k-first)){
      console.log('Glance',k,...sides.map(r=>[r.footprint,r.seen,r.paint,Object.keys(r.pieces).length].join(':')));
    }
    extra.data.push({k,sides});
  }
  eq(extra.data.length,data.length);
  console.log('Glance summary',hash(extra),'steps',extra.data.length);
  return {s,scene,pose,camera,report,room,hz,x,z,look,extra};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);await measure(process.argv[2]);
}
