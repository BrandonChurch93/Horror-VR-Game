// R436, independent of the Lobby sensor. One real sleeping rig at a
// navigable Storage point. Read its mesh and both eyes at the actual draw.
import assert from 'node:assert/strict';

export function site(nav,map,node,visibility){
  const job=map.jobs.find(j=>j.code==='J4');
  assert.equal(nav.rooms[nav.room[node]].id,'storage');
  assert.equal(job.room,'storage');assert(nav.indptr[node+1]>nav.indptr[node]);
  assert.equal(visibility,'room');
  return {room:job.room,node,at:[nav.x[node],nav.y[node]],face:[job.x,job.y],visibility};
}
export function watch(subject){
  const q=window.__refusals,g=window.__game,mesh=q.targets.board.parent.getObjectByName('the Statue, one mesh');
  const check=(ok,message)=>{if(!ok)throw Error('R436 room: '+message);};
  check(mesh?.isSkinnedMesh&&mesh.parent?.name==='statue','no Statue');
  const take=q.take,done=mesh.onAfterRender,draws=[];
  let want;
  mesh.onAfterRender=function(renderer,scene,camera){
    if(want&&renderer.xr.enabled){
      const eye=renderer.xr.getCamera().cameras.indexOf(camera);
      check(eye===0||eye===1,'not an eye');
      const v=mesh.position.clone(),points=[],geo=mesh.geometry;
      for(let j=0;j<geo.attributes.position.count;j++){
        points.push(mesh.getVertexPosition(j,v).applyMatrix4(mesh.matrixWorld).toArray());
      }
      draws.push({id:want,step:q.session.body.state.steps,eye,pose:mesh.parent.matrixWorld.toArray(),
        at:camera.matrixWorld.toArray(),proj:camera.projectionMatrix.toArray(),points,indices:Array.from(geo.index.array)});
    }
    done.apply(this,arguments);
  };
  q.take=async(...args)=>{
    want=['valve','grasp','turn','lower'].includes(args[0])?args[0]:null;
    const res=await take(...args),{row}=res;
    if(row.id==='rise'){
      check(row.step===180&&g.stand('statue',...subject.at,...subject.face),'no stand');
      check(g.leaveOut(0,false),'not showing');
    }
    if(want){
      check(!q.session.night.C[0].awake,'awake');
      for(const eye of [0,1])check(draws.some(d=>d.id===row.id&&d.eye===eye&&d.step===row.step),'no eye draw');
    }
    want=null;return res;
  };
  q.subjectResult=()=>({draws});
}
export async function record(page){
  const result=await page.evaluate(()=>window.__refusals.subjectResult());
  console.log('R436 direct room draws',result.draws.map(d=>[d.id,d.step,d.eye,d.points.length]));
  return result;
}
