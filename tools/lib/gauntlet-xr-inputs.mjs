// R629 controls, first tried during the R628 night regression. From the
// root: node tools/lib/gauntlet-xr-inputs.mjs [--timing]
// This tests the inputs, not what the headset draws. Keep playNight's
// title, real body, collisions, all three repairs and every elapsed step.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readTape,compress,playNight} from './night-xr-tape.mjs';
import {hash,hz} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const cases=['stock','open','drop','swing','carry'];
const ends=new Map([[0,626],[10,633.75],[20,645],[30,719.75]]);
const duration=rows=>rows.reduce((sum,r)=>sum+r.n,0);
// Left ray offsets in tracking space, in metres. readTape supplies the
// separate grip offset. Do not put the object at any of these positions.
function track(rest,swing){
  const reach=[.48,1.18,-.45],ready=[.27,1.19,-.36];
  const knots=[[0,rest],[46,rest],[60,reach],[63,reach],[73,ready],[78,ready],
    [84,swing?[-.22,1.38,-.38]:ready],[106,rest],[120,rest]];
  return t=>{
    const j=knots.findIndex(([at])=>t<=at);
    const [a,p]=knots[j-1],[b,q]=knots[j];
    return p.map((x,k)=>Math.fround(x+(q[k]-x)*(t-a)/(b-a)));
  };
}

export function gauntlet(mode,wait=30){
  assert(cases.includes(mode)&&ends.has(wait));
  const {tape,rows}=readTape(),{seed,seconds,cut}=tape;
  eq([seed,seconds,cut,hz,rows.length],[32,30,1013,60,1149]);
  for(const r of rows.slice(cut,cut+seconds))eq(r,{...rows[cut-1],n:hz});
  // Delays only remove whole seconds of the original still input.
  const first=1063,original=rows.slice(0,cut+wait).concat(rows.slice(cut+seconds));
  if(mode==='stock')return {tape,rows:original};
  const head=original.slice(0,first-seconds+wait),tail=rows.slice(first+2);
  eq([rows[first].n,rows[first+1].n],[60,60]);
  const hand=track(rows[first].left.pos,mode==='swing'||mode==='open');
  const part=Array.from({length:120},(_,i)=>{
    // The decoder may reuse an object across repeated rows. Copy before
    // changing either a button or a pose. Leave both sticks untouched.
    const t=i+1,r=structuredClone(rows[first+Math.floor(i/60)]);
    eq(r.left.buttons[1],0);r.n=1;r.left.pos=hand(t);
    if(mode!=='open'&&t>=61&&(mode==='carry'||t<84))r.left.buttons[1]=1;
    return r;
  });
  if(mode==='carry'){
    // With the grip occupied, the trigger takes the flap instead. This
    // is a proposed input, not proof of a gauntlet visible in the hand.
    for(let i=0;i<tail.length;i++){
      const r=tail[i]=structuredClone(tail[i]),pull=+(i>=2&&i<=8);
      eq(r.left.buttons.slice(0,2),[0,pull]);
      r.left.buttons[0]=pull;r.left.buttons[1]=1;
    }
  }
  const result=head.concat(part,tail);
  eq(duration(result),duration(original));
  eq(result.length,original.length+118);
  eq(hash(rows),tape.controls);
  return {tape,rows:result};
}

async function check(wait){
  let reference;
  const summary=[];
  for(const mode of cases){
    const {tape,rows}=gauntlet(mode,wait),ticks=[],hits=[];
    compress(rows); // includes the round-trip through expand
    const run=await playNight(tape,rows,null,{tick:b=>{
      const {time,step,input,events,sounds,actors}=b;
      ticks.push([time,step,input,events,sounds,actors]);
      const throws=events.filter(e=>e.type==='thrown');
      if(throws.length||input.throws.length){
        eq([input.throws.length,throws.length,input.throws[0]?.i,throws[0]?.what],[1,1,15,'N16']);
        const p=input.throws[0],e=throws[0];
        eq([+p.x.toFixed(2),+p.y.toFixed(2)],[e.x,e.y]);
        hits.push([time,e.x,e.y]);
      }
    }});
    const win=wait===30,reason=win?'dawn':'caught',who=win?null:'statue';
    eq([run.result.endT,run.result.reason,run.result.caughtBy,run.result.win],[ends.get(wait),reason,who,win]);
    eq(run.fixed,[[46,'fixed','J1'],[376,'fixed','J12'],[618.75,'fixed','J6']]);
    eq(run.covers,[[52.25,'hide','H7'],[381.75,'hide','H23'],...(win?[[658,'hide','H12']]:[])]);
    const expected=win?{drop:[[656.25,11.58,28.27]],swing:[[656.5,11.74,24.35]]}:{};
    eq(hits,expected[mode]??[]);
    // Compare only the actor fields actually exposed by playNight, not
    // unseen internal targets, sub-node positions, or a claim of hearing.
    const full=hash(ticks),actors=hash(ticks.map(t=>t[5])),source=hash(rows);
    if(mode==='stock')reference={full,actors};
    eq(actors,reference.actors);
    if(!hits.length)eq(full,reference.full);
    else assert.notEqual(full,reference.full);
    summary.push({mode,wait,source,full,actors,hits,steps:run.steps,used:run.used,t:run.result.endT,who});
  }
  return summary;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2);
  eq(args,args.length?['--timing']:[]);
  for(const wait of args.length?ends.keys():[30]){
    for(const trial of await check(wait))console.log('Gauntlet',JSON.stringify(trial));
  }
}
