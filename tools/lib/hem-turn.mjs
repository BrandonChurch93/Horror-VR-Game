// R726. Between the two screenshots and the first grip the guard keeps
// moving. Check the whole instruction plane, even the gaps between the
// letters, against all Statue, glove and lamp triangles for each changed
// display. A projected intersection is a risk, not a claim about ink in
// an uncaptured frame. Actual fragment counts come from hem-sight.
import assert from 'node:assert/strict';
import {Euler,Matrix4,Vector3} from 'three';
import {corners} from './van-right-field.mjs';
import {distances} from './parallax-depth.mjs';
import {XR} from '../../src/xr/numbers.js';
import {marks} from './hem-sight.mjs';
import {hash,hz} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,rad=x=>x*Math.PI/180,n=640;
export const moving=[38970,38975,38980,38985,38990,38993,38996,38999];
export const poses=[...moving,...marks.slice(2)];
const end=39002;
const eyes=[0,1],round=x=>+x.toFixed(6);
const camera=(r,i,model)=>{
  const h=r.head,rotation=new Euler(rad(h.pitch),rad(h.yaw),rad(h.roll),'YXZ');
  const p=new Vector3((i-.5)*h.eyesApart,0,0).applyEuler(rotation).add(h);
  const view=new Matrix4().makeRotationFromEuler(rotation).setPosition(p).toArray();
  return {vp:[i*n,0,n,n],view,proj:model.proj};
};
function plane(p){
  const v=(x,y)=>new Vector3(x*p.wide/2,y*p.high/2,0).applyAxisAngle(new Vector3(0,1,0),p.yaw).add(p);
  const a=v(-1,-1),b=v(1,-1),c=v(1,1),d=v(-1,1);
  return [{name:'instruction',tri:[a,b,c]},{name:'instruction',tri:[a,c,d]}];
}
function vs(cam,actor,hands,p){
  const board=distances(cam,plane(p)),risks={};
  let size=0;
  for(let j=0;j<board.owner.length;j++){
    if(!board.owner[j])continue;
    size++;
    for(const m of [actor,hands])if(m.owner[j]){
      const key=m.names[m.owner[j]];risks[key]=(risks[key]??0)+1;
    }
  }
  assert(size>0);
  return {size,risks};
}
export function trace(v){
  const frames=v.v.log.filter(r=>r.game.steps>=marks[0]&&r.game.steps<=39030);
  eq(frames.map(r=>r.game.steps),[...moving,end,39005,39008,39011,39014,39015,39018,39021,39024,39027,39028,39030]);
  const data=[];
  let worst=0;
  const template=v.observations.find(({s})=>s.step===38990).s.draw.eyes;
  for(const r of frames){
    const k=r.game.steps,o=v.observations.find(({s})=>s.index===r.i);
    eq([r.game.focus,r.game.torch,r.phase,r.board.fits,r.game.holding,r.game.tablet,r.views],
      [{kind:'hide',i:16},true,'night',true,-1,false,2]);
    for(const e of eyes){
      const cam=camera(r,e,template[e]),field=corners(r,e);
      if(o){
        const saved=o.s.draw.eyes[e];
        eq([cam.vp,cam.proj],[saved.vp,saved.proj]);
        worst=Math.max(worst,...cam.view.map((x,i)=>Math.abs(x-saved.view[i])));
      }
      data.push({step:k,e,cam,field,image:!!o});
    }
  }
  assert(worst<1e-5);
  const sides=eyes.map(i=>Math.min(...data.filter(s=>s.e===i).map(s=>s.field.within))*n);
  return {frames,worst,sides,data};
}
// Measure the height return in the player's moving eye, not along a
// world axis. Neither of these displays is a screenshot. A positive
// rise is an upward movement of the board centre, not an ink count.
export function returnMotion({frames,data}){
  const j=frames.findIndex(r=>r.game.steps===end);
  assert(j>0);
  const from=frames[j-1].game.steps,to=frames[j].game.steps;
  eq([from,to],[38999,39002]);
  const screenY=(i,e)=>{
    const {step,cam,field,image}=data[2*i+e];
    eq([step,image],[frames[i].game.steps,false]);
    const origin=new Matrix4().fromArray(cam.view).invert();
    const centre=new Vector3().copy(frames[i].board).applyMatrix4(origin);
    assert(centre.z<0);
    const q=centre.applyMatrix4(new Matrix4().fromArray(cam.proj));
    const y=(1-q.y)/2;
    assert(y>field.down[0]&&y<field.down[1]);
    return y*n;
  };
  const before=eyes.map(e=>screenY(j-1,e)),after=eyes.map(e=>screenY(j,e));
  return {from,to,ms:(to-from)*1000/hz,before:before.map(round),after:after.map(round),
    rise:before.map((v,e)=>round(v-after[e]))};
}
export function turn(prev,trial,positions){
  const a=trace(prev),b=trace(trial);
  eq(a.data.map(q=>q.cam),b.data.map(q=>q.cam));
  const rows=[],placed=[],reset=[];
  eq(XR.words.sooner.H17,22);
  for(const [i,r] of b.frames.entries()){
    const old=a.frames[i],k=r.game.steps;
    const changed=old.board.y!==r.board.y;
    if(i&&b.frames[i-1].board.yaw!==r.board.yaw)reset.push(k);
    if(!changed)continue;
    placed.push(k);
    eq([r.controls.left.buttons[1],r.game.phase],[0,'free']);
    const {mesh,hands}=positions.get(k);
    for(const id of eyes){
      const {cam,e,step,image}=b.data[2*i+id];
      eq([e,step],[id,k]);
      const actor=distances(cam,mesh.faces),gloves=distances(cam,hands);
      const before=vs(cam,actor,gloves,old.board),after=vs(cam,actor,gloves,r.board);
      const row={step,e,image,before,after};
      rows.push(row);
      console.log('Plane',JSON.stringify(row));
    }
  }
  eq(placed,moving);eq(reset,[38996,end,39008,39014]);
  eq(rows.filter(r=>r.image).map(r=>r.step),[38970,38970,38990,38990]);
  assert(rows.filter(r=>r.step===38990).every(r=>r.before.risks['legs 0']>0));
  const risks=rows.filter(r=>Object.keys(r.after.risks).length);
  const motion={original:returnMotion(a),trial:returnMotion(b)};
  eq(motion.original.after,motion.trial.after);
  return {placed,reset,restored:end,motion,displays:b.frames.length,images:b.data.filter(p=>p.image).length/2,
    nearEdge:b.sides.map(round),cameraError:b.worst,observed:hash(b.data),all:hash(rows),risks};
}
