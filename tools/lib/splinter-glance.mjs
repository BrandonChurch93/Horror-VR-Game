// R711. Additional controller tape only. The player's camera is never
// steered by the game. Author a look over the shoulder and counter-steer
// on the left stick; leave both hands, buttons and original trials alone.
// Import after the isolated module hook in splinter-views.
import ok from 'node:assert/strict';
import {Quaternion} from 'three';
import {pullPlan} from './amphora-inputs.mjs';
import {packet} from './sarcophagus-route.mjs';
import {hash,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=ok.deepStrictEqual,rad=Math.PI/180,f=Math.fround;

// Body step relative to contact, degrees relative to backwards, pitch
// in radians. Cross the horizontal stick axis symmetrically; the game's
// normal dead zone applies, including through the last two small turns.
const keys=[
  [0,180-.57/rad,-.73],[4,140,-.82],[11,106,-.925],[19,74,-.995],
  [27,45,-1.02],[36,23,-1.01],[46,15,-.92],[60,12,-.765],
  [64,12,-.71],[74,30,-.56],[86,74,-.405],[94,106,-.32],
  [110,170,-.19],[113,185,-.17],[114,180,-.17]
];
function angles(t){
  const j=keys.findIndex(k=>t<=k[0]),a=keys[j-1],b=keys[j];
  const mix=i=>a[i]+(b[i]-a[i])*(t-a[0])/(b[0]-a[0]);
  return [mix(1)*rad-Math.PI,mix(2)];
}
export function turn(first){
  const p=pullPlan('slow'),rows=[],timeline=[],stop=first+keys.at(-1)[0];
  const legs=p.legs.slice(3,5),bearing=legs.map(({from,to})=>Math.atan2(from[0]-to[0],from[1]-to[1]));
  eq([legs[0].inside[0],legs[0].last,legs[1].first,hz],[first,first+27,first+28,60]);
  let edited=0,swing=0,prior;
  for(const [i,r] of p.rows.entries()){
    const mark=p.timeline[i],k=mark.k;
    if(k<=first||k-r.n>=stop){
      rows.push(r);timeline.push(mark);
      if(k===first)prior=new Quaternion(...r.head.slice(3)).normalize();
      continue;
    }
    for(let step=k-r.n+1;step<=k;step++){
      const row={...r,n:1};
      if(step<=stop){
        const side=Number(step>=legs[1].first),[a,pitch]=angles(step-first);
        eq(mark.label,legs[side].label);
        // The held pads have already been recorded. Change only the
        // head orientation and the two axes of the movement stick.
        row.head=packet(bearing[side]+a,pitch).head;
        eq(row.head.slice(0,3),r.head.slice(0,3));
        const q=new Quaternion(...row.head.slice(3)).normalize();
        swing=Math.max(swing,prior.angleTo(q)/rad);prior=q;
        const axes=[null,null,f(.95*Math.sin(a)),f(-.95*Math.cos(a))];
        const length=Math.hypot(...axes.slice(2).map(v=>Math.abs(v)<XR.stick.dead?0:v));
        ok(length>=XR.stick.walkAt&&length<=1);
        row.left={...r.left,axes};edited++;
      }
      rows.push(row);timeline.push({...mark,k:step});
    }
  }
  eq(edited,stop-first);ok(swing<6);
  const index=timeline.findIndex(t=>t.k===p.door);
  eq(rows.slice(index),p.rows.slice(p.timeline.findIndex(t=>t.k===p.door)));
  eq(p.commands,hash(p.rows));ok(hash(rows)!==p.commands);
  return {...p,rows,timeline,commands:hash(rows),edited,swing,stop};
}

// Compare the new walk against the control on the *same* steps.
// Comparing a pitch change to a byte-identical rules input is wrong:
// the guard is facing the other way. Compare the actual sound, events,
// Listener behaviour, hiding and clearance, not just the end screen.
export function compare(first,plan,control,other){
  const changes=[];
  for(const [step,point] of other.feet){
    const a=control.feet.get(step);
    ok(a);changes.push([step,1000*Math.hypot(a[0]-point[0],a[1]-point[1])]);
  }
  const worst=changes.reduce((a,b)=>a[1]>b[1]?a:b);
  const events=other.outcome.filter(e=>e.step>=first-1).flatMap(e=>
    e.events.map(x=>[e.step,x.type,x.who??x.what??null]));
  console.log('Turn',plan.edited,'steps, largest angular step',plan.swing,
    'maximum foot offset mm',worst,'events',JSON.stringify(events));
  eq(other.outcome.length,control.outcome.length);
  for(const [i,row] of other.outcome.entries())eq(row,control.outcome[i],'rule step '+row.step);
  eq(other.end,control.end);eq(other.end[2],'hidden');
  eq(changes.length,control.feet.size);ok(worst[1]<10);
  eq(events.map(e=>e.slice(0,2)),[[11535,'bump'],[11535,'hunt'],[11760,'aware'],[11985,'hide'],[12780,'giveup']]);
  return {commands:plan.commands,edited:plan.edited,swing:plan.swing,steps:changes.length,
    worst,events,end:other.end,state:hash(other.outcome),route:other.route};
}
