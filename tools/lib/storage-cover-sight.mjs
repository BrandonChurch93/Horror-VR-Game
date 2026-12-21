// R541. The Night owner's one-line experiment, with the entire visit
// through the hide, not just the turn at the shelving. This module is
// for Node only. No game file, input or actor position is overwritten.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {loadWorld} from './world-node.mjs';
import {sha,digest} from './locker-night.mjs';
import {topSpeeds} from '../../src/game/session.js';

const eq=assert.deepEqual;
const original='      if (l && e <= cfg.lamp.lampR) return true;';
const test=[
  '      // R541 TEST ONLY (not shipped): a real body in the dark, no flashlight, no tablet, room not lit: the Lamplighter\'s own lamp',
  '      // radius is tested along the ray from where it is drawn before its move to where the body is, not node to node.',
  '      const lt = P.human && !P.flash && !P.tablet && !roomLitEff(ROOM[P.node]) ? (e <= 45 && clearLine(c.px, c.py, P.px, P.py)) : l;',
  '      if (lt && e <= cfg.lamp.lampR) return true;'
].join('\n');

function trace(v,sim,rules){
  const cfg=structuredClone(rules);delete cfg._from;
  const n=sim.openNight(cfg,null,v.plan.seed,{tell:true,wish:false}),c=n.C[1];
  const rows=[];
  for(const r of v.history.rules){
    if(n.done)break;
    n.tick(structuredClone(r.input));
    const [x,z]=n.posOf(c);
    rows.push({t:n.t,mode:c.mode,sees:c.sees,at:[x,z],node:c.node,path:c.dP,gap:c.eP,
      knows:c.knowsHide,entering:n.P.entering,hidden:n.P.hidden,events:structuredClone(n.told),
      end:n.done?n.result.caughtBy:null});
  }
  return rows;
}
function describe(rows){
  const when=f=>rows.filter(f).map(x=>x.t),changes=rows.filter((x,i)=>x.mode!==rows[i-1]?.mode);
  const hidden=rows.filter(x=>x.hidden===3);
  const nearest=group=>group.length?Math.min(...group.map(x=>x.gap)):null;
  return {rows:rows.length,sha:digest(rows),last:rows.at(-1).t,catch:rows.at(-1).end,
    senses:when(x=>x.sees),nearSensed:nearest(rows.filter(x=>x.sees)),
    modes:changes.map(x=>[x.t,x.mode]),enter:rows.find(x=>x.entering>0)?.t??null,
    inside:hidden[0]?.t??null,until:hidden.at(-1)?.t??null,nearestInside:nearest(hidden),
    found:when(x=>x.knows===3),giveUp:when(x=>x.events.some(e=>e.type==='giveup'&&e.who==='lamp'))};
}
// Replay just the human-to-rule interface in the real session. Compare
// the normal, smoothed draw position with the actual stereo packets
// at alpha 0. A change of graph target is not necessarily a visual jump.
function follow(v,{openSession,sim,nav,map,rules}){
  const {period,hz,who,seed}=v.plan,rows=v.history.rules;
  const state={crouch:false};
  let cursor=0;
  const body={start(){},state,step(){},human(){
    const r=rows[cursor++];
    [state.x,state.z]=r.pos;
    return structuredClone(r.input);
  }};
  const s=openSession({sim,nav,map,rules,seed,body,source:{read(){}}});
  const saved=new Map(v.history.packets.map(p=>[p.clock,p]));
  const matched=[],timeline=[];
  const end=v.history.packets.at(-1).clock,limit=topSpeeds(rules)[who]*rules.stage.follow.most/hz;
  let prev=null,max=0;
  for(let k=1;k<=end;k++){
    s.step();
    const r=rows[cursor-1];
    if(k%period===1)eq([s.night.t,s.night.posOf(s.night.C[who])],[r.t,r.at]);
    if(k<v.depart)continue;
    const p=s.creature(who,0),q=s.ruledCreature(who,0);
    const drawn=[p.x,p.z],ruled=[q.x,q.z];
    const a=saved.get(k);
    if(a){
      eq(a.drawn.at,[+p.x.toFixed(2),0,+p.z.toFixed(2)],'drawing at '+k);
      matched.push(k);
    }
    if(prev){
      const step=Math.hypot(p.x-prev.x,p.z-prev.z);
      if(step>max)max=step;
      assert(step<=limit+1e-8,k+' exceeds the existing draw-speed limit');
    }
    if(k%period===1&&r.t>=119&&r.t<=120){
      const t=rows[cursor-2];
      const next=s.creature(who,1);
      timeline.push({t:r.t,clock:k,drawn,ruled,target:r.at,rawDelta:Math.hypot(r.at[0]-t.at[0],r.at[1]-t.at[1]),
        smoothedDelta:Math.hypot(next.vx,next.vz)*rules.dt});
    }
    prev=p;
  }
  eq(cursor,rows.length);
  eq(matched,v.history.packets.filter(q=>q.clock>=v.depart).map(q=>q.clock));
  eq(timeline.length,5);
  return {from:v.depart,through:end,matched,max,limit,timeline};
}
export async function lineTest(tapes,data){
  const {sim,rules}=data;
  eq(tapes.map(v=>[v.completed,v.plan.name,v.plan.seed,v.pace]),[[true,'lamp',2,'run'],[true,'lamp',2,'sneak']]);
  const source=read('src/sim/night.js','utf8');
  eq(sha(source),'ac35ce2f6fa3b633de0ea57b6df15e809bcfc4bf96f359f1fb561fac8c90a89c');
  eq(source.split(original).length,2);
  const variant=source.replace(original,test);
  eq(sha(variant),'724150aee9b7e7ba17eaa5a797bd3531e5184197ed5612e32fe1ee1b8a577fe3');
  const {createSim}=await import('data:text/javascript,'+encodeURIComponent(variant));
  const other=createSim(loadWorld('data',{losTable:false,keep:1500}));
  const visits=tapes.map(v=>{
    const base=trace(v,sim,rules),alt=trace(v,other,rules);
    eq(base.length,v.history.rules.length);
    for(const [i,a] of base.entries()){
      const b=v.history.rules[i];
      eq(a,Object.fromEntries(Object.keys(a).map(k=>[k,b[k]])),v.pace+' row '+i);
    }
    const first=base.findIndex((x,i)=>i>=alt.length||digest(x)!==digest(alt[i]));
    const stock=describe(base),testRay=describe(alt);
    if(v.pace==='sneak'){
      eq([first,stock.catch,stock.last],[-1,'lamp',110.25]);eq(testRay,stock);
    }else{
      eq([base[first].t,stock.senses[0],testRay.senses[0]],[108,108,108.25]);
      eq([stock.catch,stock.inside,stock.found,stock.giveUp],[null,112.25,[],[119]]);
    }
    return {pace:v.pace,inputs:digest(v.history.rules.map(q=>q.input)),
      firstDifference:first<0?null:base[first].t,stock,testRay};
  });
  eq(read('src/sim/night.js','utf8'),source);
  return {source:sha(source),variant:sha(variant),visits,drawing:follow(tapes[0],data)};
}
