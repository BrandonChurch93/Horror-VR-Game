// R793. One immutable input sequence from the title, not a checkpoint.
// The guard leaves J3 nine and a quarter seconds earlier than in R770.
// Do not move the clock, borrow a session, or aim at a creature.
import assert from 'node:assert/strict';
import {hz,per,hash,rules} from './listener-walk.mjs';
import {other,tape} from './torchpass-input.mjs';
import {record} from './grille-input.mjs';
import {walk} from './sabre-input.mjs';
import {swap} from './tins-route.mjs';

const eq=assert.deepStrictEqual;
const panels={
  left:{switch:'0ae2989d9ce9c94f53c786ddfc6aeb82edc99092de77407e8429d0d5924f816d',
    same:'fb097eacca1c1408c52296805440e90552c49561c087392ee2ec8923ce9fa879'},
  right:{switch:'89c21302dfd4cd743585987bc40a8b167211f41c44f9d8e1be2e272c929e5e52',
    same:'04a770281e9ab947871930d3c6633ae60843a611d0040d7c49637c8e36a14f1f'}
};
const steps=rows=>rows.reduce((k,r)=>k+r.n,0);
export const panel=7704;
eq([hz,per,rules.player.run,rules.player.sneak],[60,15,4,1]);
const quiet={look:true},mixed={east:'run',look:true,brake:300};
export const choices={
  sprint:{pace:'run',look:true},walk:{pace:'walk',look:true},
  quiet,burst:{east:'run',look:true},brake:mixed,
  ahead:{...mixed,look:false},short:{...quiet,grip:'short'},stay:{...quiet,exit:'open'}
};

export function route(hand,key,action='switch'){
  assert(Object.hasOwn(choices,key)&&['switch','same'].includes(action));
  const first=tape(hand,{action,route:'quiet',wait:5*hz}),{out,rows}=first;
  const prefix={steps:first.marks.end,rows:rows.length,hash:hash(rows)};
  eq(prefix,{steps:panel,rows:4509,hash:panels[hand][action]});
  eq(out,action==='switch'?other(hand):hand);
  const s=record(out,{...choices[key],alarm:true}),gap=s.prefix.steps-panel;
  eq([gap,s.marks.listen,s.marks.end],[555,17041,17385]);
  const physical=r=>out==='left'?r:swap(r);
  eq(physical(s.rows[s.prefix.rows-1]),rows.at(-1));
  const at=k=>k<s.marks.listen?k-gap:k;
  const marks=Object.fromEntries(Object.entries(s.marks).map(([name,k])=>[name,at(k)]));
  const legs=s.legs.map(l=>({...l,start:at(l.start),end:at(l.end)}));
  let k=panel;
  for(const packet of s.rows.slice(s.prefix.rows)){
    const row=physical(packet);
    // Spend the extra time at rest after reaching the cupboard, not
    // at the panel. Every sample still runs the regular fixed steps.
    if(k===marks.clear){
      eq(gap%per,0);
      for(const h of ['left','right']){
        eq(row[h].buttons.some(Boolean),false);eq(row[h].axes.slice(2),[0,0]);
      }
      for(let j=0;j<gap;j+=per){rows.push({...row,n:per});k+=per;}
    }
    rows.push(row);k+=row.n;
  }
  eq([k,steps(rows.slice(2))],[marks.end,marks.end]);
  if(s.exit==='push'&&s.grip!=='short'){
    // The same stick turn and first five metres as the westbound run
    // to the Armour hall. Stop and release the controls in the lane.
    const t=walk(out),lane=t.legs[0],run=5*hz/rules.player.run;
    eq([t.prefix.steps,t.marks.leave,lane.name,lane.start],[k,k,'lane',t.marks.west+1]);
    eq(physical(t.rows[t.prefix.rows-1]),rows.at(-1));
    marks.west=t.marks.west;
    marks.stride=marks.west+run;
    for(const raw of t.rows.slice(t.prefix.rows)){
      if(k===marks.stride)break;
      const row=physical(raw);rows.push(row);k+=row.n;
    }
    eq(k,marks.stride);
    legs.push({...lane,end:k,u:lane.x-5});
    const rest=structuredClone(rows.at(-1));
    rest.left.axes.splice(2,2,0,0);rest.n=1;
    for(let j=0;j<hz;j++){rows.push(structuredClone(rest));k++;}
    marks.end=k;
  }
  eq(steps(rows.slice(2)),marks.end);
  eq(hash(rows.slice(0,prefix.rows)),prefix.hash);
  return {...first,key,prefix,after:marks,route:key,legs:[...first.legs,...legs],look:s.look,
    grip:s.grip,exit:s.exit,
    marks:{...first.marks,end:k},rows,inputs:hash(rows)};
}
