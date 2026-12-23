// R607. For the head footprint only, distinguish a ray through the
// VR shell from one cleared by the actual boilers. A free ray here
// is not a claim that the player recognised the creature.
// node tools/lib/trolley-outage-boilers.mjs NOW [NOW_OFF]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Raycaster,Vector2,Scene} from 'three';
import {makeBody} from '../../src/game/body.js';
import {makeHide} from '../../src/xr/hide.js';
import {hash,map,nav,rules,world} from './listener-walk.mjs';
import {rooms} from './trolley-stride-doors.mjs';
import {camera} from './amphora-sight.mjs';
import {opacity} from './van-xr-pane.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {saved,schedules} from './trolley-outage-live.mjs';
import {packets} from './trolley-outage-check.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const sides=['boiler_a','boiler_b'].map(id=>map.furn.find(q=>q.id===id));
const [west,east]=sides,edge=west.y1;
eq([west.x1,east.x0,edge,east.y1,west.h,east.h],[53.2,54,3,3,2.4,2.4]);
function opening(){
  const free=new Uint8Array(read('data/free.u8'));
  const spot=makeBody({map,nav,rules,free,sight:world.sight}).hides[6];
  eq([spot.code,spot.eye,spot.x,spot.z,spot.kind],['H7',1.62,53.6,1.5,'soft']);
  const shell=makeHide({scene:new Scene(),view:()=>({...rules.stage.hide,fov:rules.hand.fov})});
  shell.frame({spot,eye:spot.eye});shell.mesh.updateMatrixWorld(true);
  const state=JSON.parse(JSON.stringify({...shell.state,look:shell.state.look*180/Math.PI}));
  eq([state.on,state.dim,state.side,shell.mesh.material.depthTest],[true,.25,null,false]);
  return {mesh:shell.mesh,state};
}
function trace(surfaces,shell,r,e,runs,n,normal,removed,proof){
  const view=camera(r,e),start=view.position,from=start.toArray();
  const caster=new Raycaster(),point=new Vector2(),rays=[];
  const counts={projected:0,shellOpaque:0,west:0,east:0,through:0,other:0,
    changed:0,strong:0,behindChange:0,behindStrong:0};
  const clear=[],masked=[],z=[];
  assert(Math.abs(start.z-1.5)<1e-6);
  // The horizontal interval inside the true 80 cm opening at its
  // farthest edge is different in the two eyes. Check pixel centres
  // against that interval and independently intersect the GLB.
  const limits=[east.x0,west.x1].map(x=>n/2*(1+(start.x-x)/(edge-start.z)));
  const interval=limits.map(x=>Math.ceil(x-.5));interval[1]--;
  const at=([x,y,z])=>[x,y,z].map(round);
  let last=-1;
  for(const [a,len] of runs){
    assert(a>last&&len>0&&a+len<=n*n);
    for(let p=a;p<a+len;p++){
      const x=p%n,y=Math.floor(p/n);
      last=p;counts.projected++;
      point.set((x+.5)*2/n-1,1-(y+.5)*2/n);
      caster.setFromCamera(point,view);
      const ray=caster.ray,toEdge=(edge-start.z)/ray.direction.z;
      assert(toEdge>0);
      const end=ray.at(toEdge,start.clone());
      assert(end.y>0&&end.y<west.h-.06);
      const alpha=opacity(shell.mesh,from,end.toArray());
      counts.shellOpaque+=+(alpha>1-1e-6);
      assert(Math.abs(alpha-shell.state.dim)<1e-6);
      const face=end.x<west.x1?'west':end.x>east.x0?'east':'through';
      eq(face,x<interval[0]?'east':x>interval[1]?'west':'through');
      caster.near=view.near;caster.far=toEdge+1e-6;
      const hit=caster.intersectObjects(surfaces,false)[0];
      if(hit){
        if(hit.object.name!=='plant_metal')counts.other++;
        eq(hit.object.name,'plant_metal');
        assert(Math.abs(hit.point.x-(face==='west'?west.x1:east.x0))<1e-5);
        z.push(hit.point.z);masked.push(x);
      }else clear.push(x);
      eq(!!hit,face!=='through','physical aperture '+x);
      counts[face]++;
      const j=3*((2*y+e)*n+x);
      const dr=normal[j]-removed[j],dg=normal[j+1]-removed[j+1],db=normal[j+2]-removed[j+2];
      const changed=!!(dr||dg||db),strong=Math.abs(dr+dg+db)>9;
      counts.changed+=+changed;counts.strong+=+strong;
      if(hit){counts.behindChange+=+changed;counts.behindStrong+=+strong;}
      rays.push([p,round(alpha),hit?.faceIndex??null,hit?at(hit.point.toArray()):null,dr,dg,db]);
    }
  }
  eq([counts.projected,counts.changed,counts.strong],[proof.projected,proof.inside,proof.headStrong]);
  const span=a=>a.length?[round(Math.min(...a)),round(Math.max(...a))]:null;
  return {eye:at(from),interval,...counts,clear:span(clear),masked:span(masked),z:span(z),rays:hash(rays)};
}
export async function gap(dirList){
  assert(dirList.length===1||dirList.length===2);
  const plans=await schedules(),list=dirList.map((d,i)=>saved(d,i?plans.nowOff:plans.now));
  const {models,surfaces}=await rooms(list),shell=opening(),rows=[];
  const repeat=[15929,15960,15961];
  for(const [i,{v,plan}] of list.entries()){
    packets(v,plan);
    const get=f=>read(join(dirList[i],f));
    for(const k of i?repeat:[11789,11849,12149,...repeat]){
      const s=v.shots.find(q=>q.label==='step-'+k),r=v.log[s.index];
      eq([r.game.steps,r.player.room,r.player.hidden,r.phase,r.torch.on,r.veil.cut,r.veil.dark],
        [k,'plant','H7','night',false,0,0]);
      eq(r.hide,shell.state);
      eq([r.head.pitch,r.head.roll,r.head.x,r.head.y,r.head.z,r.figures[1].name,s.display.identical,v.eye],
        [0,0,...shell.state.place,'lamp',true,640]);
      assert(Math.abs(r.head.yaw-180)<1e-5);
      eq(s.display.gl.map(q=>[q.x,q.y,q.width,q.height]),[[0,0,640,640],[640,0,640,640]]);
      const [a,b,c]=await unpack(s,get,v.eye);
      const proof=score(a,b,c,v.eye,s.head,r.rays);
      const eyes=s.head.map((runs,e)=>trace(surfaces,shell,r,e,runs,v.eye,a,b,proof[e]));
      for(const q of eyes){
        eq(q.projected,q.west+q.east+q.through);
        eq([q.shellOpaque,q.other,q.behindChange,q.behindStrong,q.through],[0,0,0,0,q.changed]);
      }
      const record={step:k,t:r.t,actor:r.figures[1].at,eyes};
      console.log('Boiler opening',v.mode,JSON.stringify(record));
      if(i)eq(record,rows.find(x=>x.step===k),'same rays before detection');
      else rows.push(record);
    }
  }
  eq(rows.map(r=>r.eyes.map(q=>q.through)),[[397,399],[0,0],[419,411],[0,0],[79,0],[39,0]]);
  eq(rows[1].eyes.map(q=>q.east),[345,348]);
  eq(rows.slice(-3).map(r=>r.eyes.map(q=>q.west)),[[431,425],[347,425],[404,436]]);
  return {models,visits:list.map(i=>i.visit),shell:shell.state,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const proof=await gap(process.argv.slice(2));
  console.log('Boiler proof',hash(proof));
}
