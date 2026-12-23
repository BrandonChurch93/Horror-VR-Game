// Locate sight lines on the actual fixed plane of H11. This is a
// measurement of the emulator, not a proposed screen-space window.
// node tools/lib/box-sill.mjs out/work search patrol
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion,Vector3,Scene} from 'three';
import {makeHide} from '../../src/xr/hide.js';
import {hash,sha,rules,map} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {readVisit} from './box-live.mjs';
import {decode} from './box-pixels.mjs';
import {study,visits} from './box-search.mjs';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const same=(a,b,i)=>a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2];
const span=a=>a.length?[Math.min(...a),Math.max(...a)]:null;

// Get the junction of the black front and floor from the actual mesh,
// not by fitting a threshold to the first non-black sample. The shell
// floor is NOT the architectural floor of the Armour hall.
function junction(w){
  const H=rules.stage.hide;
  const mask=makeHide({scene:new Scene(),view:kind=>({
    ...((H.byKind&&H.views?.[kind])||H),fov:rules.hand.fov
  })});
  const item=map.hides[w.i];eq(item.code,'H11');
  mask.frame({spot:{...item,i:w.i,z:item.y,ez:item.ey},eye:w.place[1]});
  for(const key of ['at','place','left','right','under','over','soft','room','dim','side']){
    eq(mask.state[key],w[key]);
  }
  const g=mask.mesh.geometry;
  g.computeBoundingBox();
  const floor=-g.boundingBox.min.y;
  eq(floor,3);
  g.dispose();mask.mesh.material.dispose();
  return floor;
}

// IWER's two square, parallel frusta. Validate against the stored stereo
// separation and the *observed* darkening boundary before using any ray.
function eye(q,e,s){
  const f=s.frames[0],h=f.head,w=f.hide,n=q.v.eye;
  eq([q.v.iwer,n,w.at,w.look,w.side],[driver,640,[.9,1.62,14.4],-180,null]);
  eq([w.place,w.on,w.i,w.dim,w.byBand],[[.9,1.62,13.9],true,10,.25,true]);
  assert(Math.abs(h.eyesApart-.063)<1e-6);
  const rot=new Quaternion().setFromEuler(new Euler(h.pitch*rad,h.yaw*rad,h.roll*rad,'YXZ'));
  const pos=new Vector3((e-.5)*h.eyesApart,0,0).applyQuaternion(rot).add(new Vector3(h.x,h.y,h.z));
  const ray=new Vector3(),[cx,cy,cz]=w.at,dy=w.under+w.soft.under;
  return (x,y)=>{
    ray.set((2*x+1)/n-1,1-(2*y+1)/n,-1).applyQuaternion(rot);
    if(ray.z<=0)return null;
    const s=(cz-pos.z)/ray.z,across=cx-(pos.x+s*ray.x),drop=cy-(pos.y+s*ray.y);
    const inside=across>=-w.left&&across<=w.right;
    // Across increases to the guard's right (toward smaller map x).
    // A ray can hit a side before reaching the plane of the front. Use
    // its true intersection, not the extrapolated height at the pane.
    const front=Math.abs(across)<w.room;
    let wall=null;
    if(!front){
      const t=(cx-Math.sign(across)*w.room-pos.x)/ray.x;
      assert(t>0&&t<=s);
      wall={forward:pos.z+t*ray.z-w.place[2],drop:cy-pos.y-t*ray.y};
    }
    return {across,drop,inside,below:drop>dy,front,wall,
      clear:inside&&drop<=w.under&&drop>=-w.over,delta:drop-dy};
  };
}
async function locate(q,k){
  const take=label=>q.v.shots.find(s=>s.label===label+'-'+k);
  const s=take('step'),w=s.frames[0].hide,n=q.v.eye;
  const floor=junction(w);
  const [live,empty]=await decode(q.dir,s),[open,bare]=await decode(q.dir,take('shell'));
  const [,noWords]=await decode(q.dir,take('words')),[,noGrip]=await decode(q.dir,take('grip'));
  const eyes=s.head.map((runs,e)=>{
    const project=eye(q,e,s),xmm=[],ymm=[],offset=[];
    const exceptions=[],outside={behind:0,wall:0,margin:0},leaked=[];
    const sides={left:0,right:0},forward=[],wallDrop=[];
    let edge=0,opaque=0,lit=0,visible=0,blocked=0,under=0,total=0,side=0,overlay=0;
    // On the inside of the front pane, a ray whose *actual* RGB changed
    // when removing the shell cannot still show light below its black
    // boundary. Conversely the clear pane must transmit non-black light
    // from a sufficiently bright background. Skip overlaid ink/grips.
    for(let y=0;y<n;y+=2)for(let x=0;x<n;x+=2){
      const i=3*((2*y+e)*n+x);
      if(same(live,open,i)||open[i]+open[i+1]+open[i+2]<48)continue;
      // Translucent lettering can be both nonzero over a black panel
      // and different again against the room. Exclude that ink by
      // measurement rather than treating ALL nonzero RGB as light.
      if(!same(live,noWords,i)||!same(live,noGrip,i)){overlay++;continue;}
      const a=project(x,y);
      if(!a||!a.inside)continue;
      const dark=!(live[i]||live[i+1]||live[i+2]);
      if(a.delta>.002){
        if(dark){opaque++;continue;}
        // Keep every violation of the centre-ray test. Independently check
        // the four corners for a pixel spanning the actual mesh junction.
        // A crossing does not prove why the rasterizer returned colour.
        const corners=[-.5,.5].flatMap(u=>[-.5,.5].map(v=>project(x+u,y+v)));
        const range=corners.every(Boolean)?span(corners.map(p=>p.drop)):null;
        const seam=!!range&&range[0]<=floor&&range[1]>=floor;
        exceptions.push({x,y,drop:a.drop,range,seam,rgb:[...live.subarray(i,i+3)],
          actor:!same(live,empty,i)});
      }
      else if(a.clear){assert(!dark,JSON.stringify([k,e,x,y,a]));lit++;}
      else if(Math.abs(a.delta)<.002)edge++;
    }
    assert(opaque>0&&lit>0&&edge>0);
    // Only rays in the recorded head footprint on which removing the
    // Listener actually changed RGB with the shell absent. They need
    // not be face pixels; parts of the same actor can overlap.
    for(const [start,len] of runs)for(let j=start;j<start+len;j++){
      const x=j%n,y=Math.floor(j/n),i=3*((2*y+e)*n+x);
      if(same(open,bare,i))continue;
      total++;
      const a=project(x,y);
      if(!a?.front||!a.inside){
        side++;
        outside[!a?'behind':a.front?'margin':'wall']++;
        if(a){
          sides[a.across>0?'right':'left']++;
          if(a.wall){
            assert(Math.abs(a.wall.drop)<floor&&a.wall.forward>=-w.room&&a.wall.forward<=w.at[2]-w.place[2]);
            forward.push(a.wall.forward*1000);wallDrop.push(a.wall.drop*1000);
          }
        }
        if(!same(live,empty,i))leaked.push([x,y]);
        continue;
      }
      xmm.push(1000*a.across);ymm.push(1000*a.drop);
      if(!same(live,empty,i)){visible++;continue;}
      blocked++;
      if(a.below){under++;offset.push(1000*a.delta);}
    }
    eq(visible+blocked+side,total);
    eq(outside.behind+outside.wall+outside.margin,side);
    eq(sides.left+sides.right+outside.behind,side);
    eq(forward.length,outside.wall);
    if(k===2836){
      eq([sides.left,sides.right,under+side,visible,leaked.length],[0,side,total,0,0]);
      console.log('Right edge',JSON.stringify({mode:q.p.mode,k,e,total,under,margin:outside.margin,
        wall:outside.wall,forwardMM:span(forward),wallDropMM:span(wallDrop)}));
    }
    return {e,opaque,lit,edge,overlay,exceptions,total,visible,blocked,side,outside,leaked,under,acrossMM:span(xmm),dropMM:span(ymm),
      belowBlackMM:span(offset)};
  });
  const result={k,origin:w.at,clearAbove:w.at[1]-w.under,blackBelow:w.at[1]-w.under-w.soft.under,eyes};
  console.log(q.p.mode,JSON.stringify(result));return result;
}
export async function sill(w,mode){
  const q=readVisit(join(w,'box484-'+mode),mode);
  // The live minified driver is pinned, not just its version number.
  eq(sha(readFileSync('node_modules/iwer/build/iwer.min.js')),driver);
  const base=readFileSync('node_modules/iwer/lib/device/XRDeviceBase.js','utf8');
  assert(base.includes('fovy: Math.PI / 2')&&base.includes('ipd: 0.063'));
  const report=[];
  for(const k of study)report.push(await locate(q,k));
  for(const s of report)eq([s.origin,s.clearAbove,s.blackBelow],[report[0].origin,report[0].clearAbove,report[0].blackBelow]);
  const bad=report.flatMap(s=>s.eyes.flatMap(p=>p.exceptions.map(v=>({k:s.k,e:p.e,...v}))));
  console.log('Nonblack',mode,bad.length,JSON.stringify(bad));
  // Nothing off this seam may be a violation. Do not turn a coloured
  // sample into a zero even if its footprint straddles the junction.
  eq(bad.filter(p=>!p.seam||p.actor),[]);
  console.log('Plane',mode,hash(report));
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...modes]=process.argv.slice(2);
  for(const mode of modes.length?modes:visits)await sill(w,mode);
}
