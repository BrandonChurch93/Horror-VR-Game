// R662. Play the end of the third repair from the title. No saved session,
// detector input, world-space pose write, timing patch or forced direction.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {follow,options,secure} from './portico-after.mjs';
import {sample} from './relay-route.mjs';
import {hash,hz,map,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,f=Math.fround;
export const split=41149,packets=1212,dawn=hz*(rules.night-rules.dt)+1;
export const choices=[...options,'tomb','near','bull'];
eq([hz,per,rules.player.sneak,rules.player.run,XR.turn.smooth,dawn],[60,15,1,4,90,43186]);
const shrine=map.hides.find(h=>h.code==='H18');
const jamb=map.furn.filter(v=>['tomb2','tomb3'].includes(v.id));
eq([shrine.ex,shrine.ey,jamb[0].x1,jamb[1].x0,jamb[1].y1],[57.6,18.1,55.3,56.7,20.8]);

// Keep the unlit sneak, including its turn and the first 2.5 metres.
// Turn north into the tomb instead of crossing the open aisle, sidestep
// towards the shrine, then turn to watch the entrance. Stay on the floor.
export function side(mode,{across=96,north=306,watch=98,south=312,west=mode==='near'?714:858}={}){
  assert(['tomb','near','bull'].includes(mode));
  const source=follow('sneak'),k0=mode==='tomb'?source.labels['last-west']+150:source.labels['last-south'];
  const i=source.timeline.find(t=>t.k===k0).i;
  const rows=source.rows.slice(0,i+1),timeline=source.timeline.slice(0,i+1);
  const labels=Object.fromEntries(Object.entries(source.labels).filter(([,v])=>v<=k0));
  let k=k0;
  eq([k,rows.at(-1).left.axes.slice(2)],mode==='tomb'?[41449,[0,f(-.55)]]:[41239,[0,0]]);
  const base=source.rows.at(-1);
  assert([...base.left.buttons,...base.right.buttons].every(x=>!x));
  const pad=(n,where,x=0,z=0,turn=0)=>{
    assert(Number.isInteger(n)&&n>0);
    while(n){
      const a=structuredClone(base);
      a.left.axes.splice(2,2,f(x),f(z));a.right.axes[2]=f(turn);
      a.n=Math.min(n,per);k+=a.n;n-=a.n;
      const label=n?'':mode+'-'+where;
      if(label)labels[label]=k;
      timeline.push({i:rows.length,k,label});rows.push(a);
    }
  };
  if(mode==='tomb'){
    pad(hz,'north',0,0,1);
    pad(144,'threshold',0,-.55);
    pad(north-144,'inside',0,-.55);
    if(across)pad(Math.abs(across),'corner',Math.sign(across)*.55);
    if(watch)pad(Math.abs(watch),'watch',0,0,Math.sign(watch));
  }else{
    // Follow the narrow aisle between the bull and the repaired cases.
    // This is ordinary solid scenery, NOT a special hiding interaction.
    const bull=map.furn.find(o=>o.id==='lamassu');
    eq([bull.x0,bull.x1,bull.y0,bull.y1],[54.8,57.4,25.4,26.6]);
    pad(south,'tail',0,-.55);
    pad(hz,'west',0,0,1);
    // Stop facing past the sarcophagus or take another 2.4 m along
    // the same row. Both sticks have the same tilt and speed.
    if(west)pad(west,'stop',0,-.55);
    pad(hz,'watch',0,0,1);
  }
  pad(dawn-k,'wait');
  return {...source,mode,labels,rows,timeline,commands:hash(rows),last:k};
}

export function route(mode,cuts=[]){
  assert(choices.includes(mode));
  const b=options.includes(mode)?follow(mode):side(mode);
  assert(cuts.every((k,i)=>k>(cuts[i-1]??split)&&k<=dawn));
  const a=sample(b,cuts);
  eq([a.timeline[packets-1].k,hash(a.rows.slice(0,packets)),a.last],[split,secure,dawn]);
  // Equality of all held samples, not just identical end poses.
  const expand=p=>p.rows.slice(packets).flatMap(({n,...state})=>Array(n).fill(hash(state)));
  const v=expand(a);eq(v,expand(b));eq(v.length,dawn-split);
  for(const row of a.rows.slice(packets)){
    for(const h of ['left','right'])assert(row[h].buttons.every((b,j)=>!b||h==='left'&&mode==='run'&&j===3));
  }
  return {...a,chase:false,continuation:hash(v)};
}

export async function rehearsal(){
  const {engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  const {play}=await import('./relay-replay.mjs');
  for(const mode of choices){
    const a=await play(api,route(mode)),{publicResult:v,summary:s,steps}=a;
    eq([hash(steps.slice(0,split)),hash(a.beats.filter(b=>b.step<split))],
      ['9017ac31a8e7e90a30aac8576144909b400c90861005d21930a7f67d12039df4',
       'e17f882d181296b2992a9cad742a6239ba5ccb1bf6307bc3c80880c104bdf734']);
    eq([v.jobs,v.jobsFixed,v.faultsAtEnd],[['J4','J11','J7'],3,[]]);
    const poses=a.frames.filter(r=>r.k>=split&&r.label).map(r=>[r.label,r.k,
      ...[r.x,r.z,r.yaw*180/Math.PI,r.pitch*180/Math.PI].map(x=>+x.toFixed(3)),r.focus]);
    console.log('Path',mode,s.steps,s.t,v.reason,v.caughtBy,s.body,s.rules,JSON.stringify(poses));
    console.log('Events',mode,JSON.stringify(a.events.filter(b=>b.step>split&&b.type!=='aware')));
    const id=v.caughtBy==='listener'?2:0;
    console.log('Positions',mode,JSON.stringify(a.observed.filter(q=>q.k>split&&
      (q.who[id][5]<7||q.k%120===0)).map(q=>[q.k,q.who[id][1],...q.who[id].slice(5).map(z=>+z.toFixed(2))])));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await rehearsal();
