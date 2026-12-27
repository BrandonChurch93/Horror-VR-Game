// R785. Negative controls only. A ray through the centre of the
// guard proves an intersection, but a miss never certifies clearance.
// node tools/lib/veer-cross.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed} from './swivel-input.mjs';
import {chair} from './swivel-object.mjs';
import {mm} from './swivel-clearance.mjs';
import {controls} from './veer-check.mjs';
import {survey,driver} from './veer-roll.mjs';
import * as original from './caster-roll.mjs';
import {grips,route} from './caster-space.mjs';

const eq=assert.deepStrictEqual;
export async function crossing(pool,g,hand,side,late,show){
  const model=chair(),{rows,marks}=controls(hand,'sneak',side,15);
  eq(marks,{side:78,desk:168});
  if(late){
    // At 108 the rollers are already loaded. Stay at the very same
    // stick tilt; only the direction of these last 60 steps changes.
    for(const r of rows.slice(-60)){
      eq([r.n,r.left.axes[2],r.left.axes[3]],[1,0,-.52]);
      r.left.axes[2]=-.52*.6*side;r.left.axes[3]=-.52*.8;
    }
  }else eq(side,-1);
  const stock=await run(pool,rows,{hand,seed}),motion=late?driver:original;
  const advance=motion.track(g.home),path=[],hits=[],hands=grips(g.bounds),stops={};
  const sweep=route(g);
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),.01,1.6);
  let v,firstUnproven,yaw;
  function each(q){
    v=motion.sample(q,model,g.home,advance(q.b,q));
    if(!firstUnproven){
      try{sweep.add(v);}
      catch(e){
        // A failed separating plane is not itself a collision. Keep
        // checking the actual rendered triangles after that point.
        if(e.code!=='ERR_ASSERTION'||!e.message.startsWith('Body at '))throw e;
        firstUnproven=v.k;
      }
    }
  }
  const trial=await run(pool,rows,{hand,seed,each,observe(q){
    const {b}=q,k=b.steps;
    if(!k)each(q);
    const copy=pool.api.copyAt('N30');
    motion.inspect(q,model,v,t=>{
      hands.see(t);
      if(k<marks.side)return;
      yaw??=b.yaw;
      eq([k,b.phase,b.yaw,t.age,!!q.body.ok(b.x,b.z)],[marks.side+path.length,'free',yaw,null,true]);
      // Round only the reported coordinates. The mirrored centre
      // crossing can round to -0 mm; retain raw values in the ray.
      const row=[k,mm(v.x)+0,mm(v.z)+0,mm(t.distance),v.dir??1];
      path.push(row);
      if([78,108,133,150,168].includes(k))stops[k]=row.slice(1);
      ray.ray.origin.set(b.x,1.6,b.z);
      const hit=ray.intersectObject(model.root,true)[0];
      if(hit){
        const i=hit.faceIndex*3,p=hit.object.userData.parts.find(f=>f.first<=i&&i<f.first+f.count);
        hits.push([...row,p.piece,mm(hit.point.y)]);
      }
      show?.(t);
    });
    eq(pool.api.copyAt('N30'),copy);eq(model.root.parent,null);
  }});
  eq(stock,trial);eq([trial.steps,trial.changes,trial.result,path.length],[168,[],null,91]);
  eq(trial.beats.flatMap(b=>b.sounds.filter(s=>s.what==='knocked')),[]);
  const gloves=hands.report();
  eq(gloves.poses,trial.frames);
  eq(Object.values(gloves.intervals),Array(3).fill(trial.frames-1));
  assert(Object.values(gloves.swept).every(gap=>gap>0));
  const first=hits[0],last=hits.at(-1);
  assert(firstUnproven>78&&firstUnproven<=first[0]);
  if(late){
    eq(stops[108],[250*side,350,61.119,side]);
    eq(stops[133],[0,16.667,469.518,side]);
    eq([hits.length,first,last],[19,[150,-170*side,-196.667,532.547,side,'elbow',723.737],
      [168,-350*side,-196.667,532.547,side,'seat',518]]);
    eq(hits.map(v=>v[0]),Array.from({length:19},(_,i)=>150+i));
  }else{
    eq([hits.length,first,last],[41,[123,-250,100,532.547,1,'rib',898],
      [168,-250,-200,532.547,1,'seat',505.504]]);
  }
  return {hand,side,late,data:hash(stock),path:hash(path),stops,firstUnproven,
    hits:hits.length,first,last,contacts:hash(hits),gloves};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await prepare('N29',true),g=survey(pool,chair()),all=[];
  for(const [late,side] of [[false,-1],[true,-1],[true,1]]){
    let ref;
    for(const hand of ['left','right']){
      const result=await crossing(pool,g,hand,side,late);
      const {path,contacts,firstUnproven}=result,shared=[path,contacts,firstUnproven];
      if(ref)eq(ref,shared);ref=shared;
      console.log('Cross',hash(result),JSON.stringify(result));all.push(result);
    }
  }
  console.log('Negative',hash(all));
}
