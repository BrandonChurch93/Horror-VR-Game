// R659. Does H4's actual window coincide with the lost tablet rows?
// No new draw. Intersect pixel centres, not a bounding rectangle. Compare
// against the recorded prompt-off and tablet-off layers independently.
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
import {Box3,Matrix4,Raycaster,Scene,Vector3} from 'three';
import {makeHide} from '../../src/xr/hide.js';
import {XR} from '../../src/xr/numbers.js';
import {rules,map,sha,hash} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {decode} from './valve-glance-cloud.mjs';

const eq=assert.deepStrictEqual,dir='out/work/relay506-cloud/',mode='restart';
const read=f=>readFileSync(dir+f),raw=read('receipt.json'),receipt=JSON.parse(raw);
eq(sha(raw),'c1416e2756c8c33bd8a97ba5b29504cd37bcf111ce514b7472588b683495237a');
function file(name){
  const key=mode+'/'+name,b=read(key);
  eq(receipt.entries[key],[b.length,sha(b)]);return b;
}
const v=JSON.parse(gunzipSync(file('visit.json.gz'))),n=v.eye;
const s=v.shots.find(q=>q.step===17821),row=v.log[s.index],d=s.draw;
eq([n,row.game.phase,row.game.steps,row.game.hidden,row.outage,row.veil.dark],
   [640,'hidden',17821,3,true,0]);
eq(d.strip,['2:28 AM    Camera 1 of 9: Lobby','Broken: Cameras (Security office)']);
const b=await decode(s,n,file);
assert(b.live.equals(b.held)&&b.bare&&b.noTablet&&b.clear);
const h=map.hides[row.game.hidden],view=rules.stage.hide;
eq([h.code,view.byKind],['H4',false]);
const shell=makeHide({scene:new Scene(),view:()=>({...view,fov:rules.hand.fov})});
shell.frame({spot:{...h,z:h.y,ez:h.ey,i:row.game.hidden},eye:row.game.eye});
const {mesh,state}=shell;mesh.updateMatrixWorld();
eq({...state,look:state.look*180/Math.PI},row.hide);
eq([mesh.material.transparent,mesh.material.depthTest,mesh.renderOrder],[true,false,997]);
const colors=mesh.geometry.attributes.color;
// way.js places a grey bar over the window at order 998, separately
// from the words. Here the way out faces +Z, so the long axis is X.
eq([row.edge.code,row.edge.mode,row.edge.kind,row.edge.handle,row.edge.held,row.edge.spent],
   ['H4','out','take',row.inner,false,false]);
eq([state.look,h.ex-h.x],[-Math.PI,0]);
const {long,thick}=XR.way.bar;
const grip=new Box3().setFromCenterAndSize(new Vector3(...row.inner),new Vector3(long,thick,thick));
const differs=(a,c,i)=>a[i]!==c[i]||a[i+1]!==c[i+1]||a[i+2]!==c[i+2];
function test(eye,e){
  const toWorld=new Matrix4().fromArray(eye.view);
  const origin=new Vector3().setFromMatrixPosition(toWorld);
  const screen=toWorld.multiply(new Matrix4().fromArray(eye.proj).invert());
  const ray=new Raycaster(),aim=new Vector3(),target=new Vector3();
  const frame=d.faces.strip,m=new Matrix4().fromArray(frame.world),[w,h]=frame.size;
  const p=plane(eye,frame,n);assert(p.worst<1);
  const result=Array.from({length:4},()=>({area:0,black:0,signal:0,noPrompt:0,peak:0,words:0,grip:0,grey:0}));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const uv=p.inside(x,y);if(!uv)continue;
    const q=result[Math.floor(uv[1]*4)],i=3*((2*y+e)*n+x);
    aim.set((2*x+1)/n-1,1-(2*y+1)/n,0).applyMatrix4(screen).sub(origin).normalize();
    ray.set(origin,aim);
    const hit=ray.intersectObject(mesh,false)[0];
    target.set((uv[0]-.5)*w,(.5-uv[1])*h,0).applyMatrix4(m);
    assert(ray.ray.distanceToPoint(target)<1e-7&&origin.distanceTo(target)<hit.distance);
    const {a,b:mid,c}=hit.face,weights=hit.barycoord;
    const alpha=colors.getW(a)*weights.x+colors.getW(mid)*weights.y+colors.getW(c)*weights.z;
    assert(alpha>=state.dim-1e-7&&alpha<=1+1e-7);
    const peak=Math.max(b.bare[i],b.bare[i+1],b.bare[i+2]);
    q.area++;q.black+=+(alpha>1-1e-7);
    q.signal+=+differs(b.live,b.noTablet,i);
    if(differs(b.bare,b.clear,i)){q.noPrompt++;q.peak=Math.max(q.peak,peak);}
    q.words+=+differs(b.live,b.bare,i);
    if(ray.ray.intersectsBox(grip))q.grip++;
    if(peak>0&&alpha>1-1e-7){
      eq([b.bare[i],b.bare[i+1],b.bare[i+2]],[138,143,150]);
      assert(!differs(b.bare,b.clear,i)&&ray.ray.intersectsBox(grip));
      q.grey++;
    }
  }
  for(const part of result.slice(1)){
    assert(part.area>0);
    eq([part.black,part.noPrompt,part.signal,part.peak],[part.area,0,0,0]);
  }
  const top=result[0];assert(top.black<top.area&&top.peak>0&&top.peak<128);
  eq(top.signal,top.noPrompt);assert(result[1].words>0);
  for(const part of result)eq(part.grey,part.grip);
  return result;
}
const halves=d.eyes.map(test);
eq(halves.length,2);
console.log('H4 strip',JSON.stringify(halves));
console.log('H4 mask',hash(halves));
