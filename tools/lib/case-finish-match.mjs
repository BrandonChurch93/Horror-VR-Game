// R504. Independent title-to-case simulation, using the actual input
// adapters and geometry, not events copied out of the WebXR recording.
// node tools/lib/case-finish-match.mjs early|full [DIRECTORY]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion} from 'three';
import {fixture,approach} from './case-key-hands.mjs';
import {turn} from './case-key-route.mjs';
import {route,modes,retake,still,finish,fifth,endTurn} from './case-finish-route.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {inspect} from './case-finish-read.mjs';

const eq=assert.deepEqual;
const near=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-5,x+' / '+y);
const paidAt=[117.5,117.75,118,118.25,118.5];
const lastLit=7351;
export async function simulate(mode){
  const p=route(mode),early=mode===modes[0];
  const f=await fixture(),base=f.start(),stop=p.timeline.findIndex(r=>r.k===lastLit);
  eq([hz,per,rules.dt,turn],[60,15,.25,7035]);
  eq(base.work,[115.75,116,116.25,116.5,116.75,117]);
  eq([base.takes,base.lets],[0,0]);
  eq(p.payload.rows.slice(0,approach.length),approach);
  const start=approach.length;
  eq(p.timeline[start-1].k,turn);
  const pose=k=>new Quaternion(...p.payload.rows[p.timeline.findIndex(r=>r.k===k)].left.rot).normalize();
  const roll=(i,j)=>pose(i).angleTo(pose(j))*180/Math.PI;
  near(roll(turn+1,fifth),76);near(roll(fifth,endTurn),14);
  near(roll(fifth,retake),0);near(roll(retake,still),0);near(roll(still,finish-1),14);
  const final=early?finish:endTurn,done=(final-1)/hz;
  const frames=[];
  for(let i=start;i<=stop;i++){
    const q=f.send(p.payload.rows[i]),k=p.timeline[i].k;
    eq([q.k,q.t,q.done,q.torch,q.door],[k,Math.floor((k-1)/per)*rules.dt,k>=final?done:-1,true,0]);
    const held=k<(early?fifth+1:endTurn)||(early&&k>retake&&k<finish);
    eq([q.held,q.takes,q.lets],[held,1+Number(early&&k>retake),Number(k>=(early?fifth+1:endTurn))+Number(early&&k>=finish)]);
    if(k>=fifth){
      eq(q.work,k<final?2.75:3);
      near(q.key,Math.min(90,72+(k-fifth)*1.2));
    }
    if(k===fifth||early&&k>fifth&&k<=retake)near(q.turned,-76);
    if(!early&&k>=endTurn)near(q.turned,-90);
    if(early&&k>retake&&k<=still)eq([q.turned,q.use],[0,false]);
    if(early&&k>=finish-1)near(q.turned,-14);
    // send() returns state, while fixture.frames stores state plus the
    // keyboard flag. These are all controller packets, even at a release.
    assert(!Object.hasOwn(p.payload.rows[i],'e'));
    frames.push({...q,keys:false});
  }
  const result=f.report(),n=early?2:1;
  eq(result.fixed,[[final,done,'J7']]);eq(result.paid,[...paidAt,done]);
  eq([result.degrees,result.work,result.takes,result.lets,result.step],[90,3,n,n,lastLit]);
  const inputs=JSON.parse(JSON.stringify(f.inputs));
  eq([hash(inputs),inputs.length],[result.inputs,Math.ceil(lastLit/per)]);
  eq(frames,f.frames);eq(hash(frames),result.frames);
  return {base,frames,result,inputs,start};
}

export async function compare(v){
  const {base,frames,result,inputs,start}=await simulate(v.mode);
  const delta={};
  // IWER round-trips matrices through floats. Account for the residuals
  // separately; never approximate a click, count, rule or event.
  function number(key,a,b,i){
    if(a===b)return;
    assert(Number.isFinite(a)&&Number.isFinite(b),key+' '+i);
    // R498 allows round-trip differences on the landing of the thrown
    // jar. Restrict that permission to the one jar, tick and vector.
    if(key==='input.throws[].x'||key==='input.throws[].y'){
      eq(i,131);assert(Math.abs(a-b)<1.3e-7,key);
    }else assert(['hand','grip','key','input.x','input.y','input.fx','input.fy','input.fup'].includes(key),key);
    near(a,b);const d=delta[key]??={count:0,max:0};
    d.count++;if(Math.abs(a-b)>d.max)Object.assign(d,{max:Math.abs(a-b),i,a,b});
  }
  function same(key,a,b,i){
    if(a===b)return;
    if(!a||typeof a!=='object'||!b||typeof b!=='object')return number(key,a,b,i);
    eq(Array.isArray(a),Array.isArray(b));eq(Object.keys(a).sort(),Object.keys(b).sort());
    for(const k of Object.keys(a))same(key+(Array.isArray(a)?'[]':'.'+k),a[k],b[k],i);
  }
  const wire=v.beats.slice(0,inputs.length).map(b=>b.input);
  for(const list of [wire,inputs])eq(list.flatMap((b,i)=>b.throws.map(q=>[i,q.i])),[[131,2]]);
  const landing=Math.hypot(...['x','y'].map(k=>wire[131].throws[0][k]-inputs[131].throws[0][k]));
  assert(landing<2e-7);
  for(const [i,b] of inputs.entries())same('input',b,wire[i],i);
  eq(v.beats.flatMap(b=>b.events.filter(e=>e.type==='fixed').map(e=>[b.step+1,b.witness.t,e.job])),result.fixed);
  eq(v.beats.filter(b=>b.input.fix===0).map(b=>b.witness.t),[...base.work,...result.paid]);
  for(const [i,q] of frames.entries()){
    const a=v.log[start+i],f=a.faults[0],[door,key]=a.job.parts;
    eq([a.game.steps,a.t,f.worked,f.fixedAt,door.value,key.held,key.takes,key.lets,a.job.use,a.torch.on],
      [q.k,q.t,q.work,q.done,q.door,q.held,q.takes,q.lets,q.use,q.torch],'case at '+q.k);
    number('key',key.value,q.key,q.k);number('hand',key.turned,q.turned,q.k);
    eq(!!q.hand,!!a.grip,'hand present '+q.k);
    if(q.hand)sameGrip(q.hand,a.grip,q.k);
  }
  function sameGrip(a,b,i){eq([a.length,b.length],[3,3]);for(const j of [0,1,2])number('grip',a[j],b[j],i);}
  return {mode:v.mode,base,result,delta,landing,steps:result.step,frames:frames.length,rules:inputs.length,
    identical:wire.filter((x,i)=>hash(x)===hash(inputs[i])).length,wire:hash(wire)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(dir)console.log('Match',JSON.stringify(await compare((await inspect(mode,dir)).v)));
  else{
    const {base,result,frames,inputs}=await simulate(mode);
    console.log('Fixture',JSON.stringify({mode,base,result,frames:frames.length,rules:inputs.length}));
  }
}
