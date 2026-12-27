// R758. Check the sightline before the game takes over for a catch.
// No change to the cameras, joints, patrol, clock, masks or controllers.
// node tools/lib/sluice-sight.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {museum} from './strips-route.mjs';
import {trace} from './sluice-route.mjs';
import {galleryEyes,dimensions} from './pew-depth.mjs';
import {tools,paint} from './scuttle-scene.mjs';
import {distances} from './parallax-depth.mjs';
import {id} from './riser-depth.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,eye=640,round=x=>+x.toFixed(6);
export const counts=v=>v.marks.map(dimensions);
export const wheelName='valve_wheel__wheel__metal';
const samples={
  run:[17863,17899,17910],brake:[20475,20505],look:[20465,20475,20505],
  miss:[22094,22103,22283,22456],retake:[17253,18265,21799,22094,22103,22283,22456]
};
const span={run:[17863,17910],brake:[20430,20505],look:[20430,20505]};

// One material on the rim, four spokes and the hub. A different ink
// only where the wheel really is the nearest opaque surface. Compare
// to its own depth, never redraw over a glove or through a wall.
function wheel(shot,i,data,pixels,n,hand){
  const meshes=shot.world.filter(m=>m.name===wheelName);
  eq(meshes.length,1);
  const [{faces}]=meshes;eq(faces.length,260);
  const alone=distances(shot.lenses[i],faces,null,n);
  // The mesh names are roles, not physical controllers. The game
  // mirrors both on a swap, but the working glove is still named left.
  const keep=Buffer.alloc(n*n),cover={left:0,right:0};
  const light=hand==='left'?'right':'left';
  let projected=0,visible=0;
  for(let j=0;j<keep.length;j++){
    if(!alone.owner[j])continue;
    projected++;
    const part=data.mask[j];
    if(part===id['hand: left'])cover[hand]++;
    if(part===id['hand: right'])cover[light]++;
    assert(data.depth[j]>=alone.depth[j]);
    if(part!==id.other||data.depth[j]!==alone.depth[j])continue;
    visible++;keep[j]=1;
    if(pixels)for(let c=0;c<3;c++){
      const k=3*j+c;
      pixels[k]=Math.min(255,Math.round(pixels[k]*[250,169,75][c]/[84,101,123][c]));
    }
  }
  assert(visible+cover.left+cover.right<=projected);
  return {projected,visible,...cover,mask:sha(keep)};
}

export async function pipeEyes(){
  const gallery=await galleryEyes(),f=await tools(),{eyePixels,together,palette}=await paint();
  eq(palette.other,'54657b');
  function frame(q,cache,n=eye){
    const {b,session}=q;
    assert(n===eye||n===160);eq(q.headMotion.dark,0);
    if(b.steps<21799)return gallery.frame(q,cache,n);
    const shot=gallery.shot(q,cache);
    eq([b.phase,shot.pane,shot.grip.length],['free',null,0]);
    const {hand}=q;
    eq([hand,XR.hands.light].sort(),['left','right']);
    for(const role of ['left','right']){
      let node=q.scene.getObjectByName('hand: '+role);
      while(node&&node.name!=='xr hand')node=node.parent;
      assert(node?.visible);eq(node.scale.x,hand==='left'?1:-1);
      if(role==='left')eq(node.matrixWorld.elements.slice(12,15).map(round),q.state.hand.map(round));
    }
    const eyes=[0,1].map(i=>f.readEye(shot,i,n)),rgb=n===eye?eyes.map(eyePixels):[null,null];
    const marks=eyes.map((d,i)=>{
      eq(sha(d.mask),d.out.mask);
      return {...d.out,wheel:wheel(shot,i,d,rgb[i],n,hand)};
    });
    const v=q.fix.state().pieces.J4;
    const notes={step:b.steps,time:session.night.t,phase:b.phase,mode:session.night.C[2].mode,
      guard:[b.x,b.z],at:q.actors.rigs[2].root.position.toArray(),head:q.row.head,lenses:shot.lenses,
      pose:hash(shot.actor.map(a=>a.world.elements)),pane:null,marks,
      valve:[round(v.angle),v.broken,v.left.held,round(v.left.travel)],
      grip:b.hand.map(round),pad:hash(q.row)};
    return {notes,pixels:n===eye?together(...rgb):null};
  }
  return {frame,batches:gallery.batches};
}

// Preserve every boundary in the run of samples. This is geometry
// on a fixed grid, not visibility of the final, lit Listener.
function intervals(rows,fn){
  const spans=[];
  for(const [k,left,right] of rows)if(fn(left)&&fn(right)){
    if(spans.at(-1)?.[1]===k-1)spans.at(-1)[1]=k;
    else spans.push([k,k]);
  }
  return spans;
}
const body=a=>a[0]>0,face=a=>a.slice(1).every(Boolean);
export async function inspect(hand){
  assert(['left','right'].includes(hand));
  const pool=await museum({storage:true}),view=await pipeEyes(),cache=view.batches(),out={},full={};
  for(const [key,chosen] of Object.entries(samples)){
    const sweep=[],readings=full[key]=[],fine=[];
    const r=await trace(pool,hand,key,q=>{
      const k=q.b.steps;
      if(span[key]&&k>=span[key][0]&&k<=span[key][1]){
        const {notes}=view.frame(q,cache,160);
        sweep.push([k,...counts(notes)]);
      }
      if(!chosen.includes(k))return;
      const {notes:a,pixels}=view.frame(q,cache);
      eq(k,a.step);readings.push(a);
      const w=a.marks.map(m=>m.wheel?[m.wheel.visible,m.wheel.left,m.wheel.right]:null);
      fine.push([k,counts(a),w,a.valve??null,hash(a),sha(pixels)]);
    });
    eq(fine.map(v=>v[0]),chosen);
    if(span[key]){
      const [first,last]=span[key];
      eq(sweep.map(a=>a[0]),Array.from({length:last-first+1},(_,j)=>first+j));
      eq(r.caught,last);eq(readings.at(-1).step,last);
    }
    const a=out[key]={hand,key,route:hash(r),actor:r.actor,after:r.after,coarse:sweep.length,
      any:intervals(sweep,body),face:intervals(sweep,face),grid:hash(sweep),fine};
    console.log('Eyes',hand,key,hash(a),JSON.stringify(a));
  }
  eq(out.brake.any,[]);eq(out.brake.face,[]);
  eq([out.brake.actor,out.brake.after],[out.look.actor,out.look.after]);
  for(const a of full.brake){
    const b=full.look.find(v=>v.step===a.step);
    eq(a.guard.map(round),b.guard.map(round));
    for(const k of ['pose','time','at','mode'])eq(a[k],b[k]);
    assert(!counts(a).some(body)&&counts(b).every(face));
    assert(hash(a.lenses)!==hash(b.lenses));
  }
  for(const a of full.miss){
    const b=full.retake.find(v=>v.step===a.step);
    for(const k of ['pad','grip','guard','head','lenses'])eq(a[k],b[k]);
    eq(a.valve,[-120,true,false,0]);
    if(a.step<=22103)eq(a.marks,b.marks);
    for(const [i,m] of a.marks.entries()){
      const w=b.marks[i].wheel;
      assert(m.wheel.visible&&w.visible);
      if(a.step>22103)assert(m.wheel.mask!==w.mask);
    }
  }
  const half=full.retake.find(a=>a.step===22283),stop=full.retake.at(-1);
  eq(half.valve.slice(1),[true,true,60]);eq(stop.valve.slice(0,3),[0,false,false]);
  assert(half.marks.every(m=>m.wheel[hand]>0));
  console.log('Sight',hand,hash(out),'assets',hash(pool.assets));
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...extra]=process.argv.slice(2);eq(extra,[]);await inspect(hand);
}
