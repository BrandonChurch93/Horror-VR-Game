// R672. Replay the actual player inputs from the controller route. The two
// sync calls bracket lampStep: the state on return is TOO LATE to measure
// the sight ray. Watch the write, without changing its value, then compare
// the completed tick with the controller run. No test hooks in the game.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createSim} from '../../src/sim/night.js';
import {world,nav,map,rules,hash,per,hz} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {plant} from './trolley-pass-play.mjs';
import {traceLever} from './trolley-stride-replay.mjs';
import {order,managed,controls} from './flue-live.mjs';
const eq=assert.deepStrictEqual;
const point=i=>[world.X[i],world.Y[i]],part=map.furn.find(x=>x.id==='chiller');
const rounded=n=>+n.toFixed(6);
const cell=(x,y)=>Math.floor(y/nav.res)*nav.NX+Math.floor(x/nav.res);

// Independent of the game's sight tests. Intersect the segment with the
// physical rectangle, and separately partition it at EVERY grid line.
// Count a cell only if a non-zero length passes through it. This is an
// overhead map test, not an eye ray or a claim about what gets rendered.
export function crossing(a,b){
  const [x,z]=a,dx=b[0]-x,dz=b[1]-z,length=Math.hypot(dx,dz),stops=[0,1];
  let enter=0,leave=1;
  for(const [o,d,min,max] of [[x,dx,part.x0,part.x1],[z,dz,part.y0,part.y1]]){
    if(!d){if(o<min||o>max)leave=-1;continue;}
    const t=(min-o)/d,u=(max-o)/d;
    enter=Math.max(enter,Math.min(t,u));leave=Math.min(leave,Math.max(t,u));
    for(let i=Math.floor(Math.min(o,o+d)/nav.res)+1;i*nav.res<Math.max(o,o+d);i++){
      const f=(i*nav.res-o)/d;if(f>0&&f<1)stops.push(f);
    }
  }
  stops.sort((a,b)=>a-b);
  const blocked=t=>world.sight[cell(x+dx*t,z+dz*t)]!==0;
  let metres=0,hits=0;
  for(let i=1;i<stops.length;i++){
    const delta=stops[i]-stops[i-1];
    if(delta>1e-12&&blocked((stops[i]+stops[i-1])/2))metres+=delta*length;
  }
  const n=Math.max(2,Math.ceil(length/.1));
  for(let i=1;i<n;i++)if(blocked(i/n))hits++;
  return {samples:n-1,hits,solid:rounded(metres),chiller:rounded(length*Math.max(0,leave-enter))};
}

// Show independent reasons, including when several apply. Glow uses the
// walking distance and deliberately does NOT require an open line. Finding
// an already hidden guard is a different branch and never sets c.sees.
export function sense(q,open){
  if(q.hidden>=0)return [];
  const {seeFlash,seeTablet,lampR,glow}=rules.lamp,lit=open&&q.range<=45,out=[];
  if(q.flash&&q.path<=glow)out.push('glow');
  if(q.flash&&lit&&q.range<=seeFlash)out.push('beam');
  if(q.tablet&&lit&&q.range<=seeTablet)out.push('tablet');
  if(lit&&q.range<=lampR)out.push('lamp');
  if(lit&&q.litRoom)out.push('room');
  return out;
}

export function replay(ref,make=createSim,compare=true){
  const sim=make(world),cfg=structuredClone(rules);delete cfg._from;
  const night=sim.openNight(cfg,null,ref.plan.seed,{tell:true}),{P,C}=night,c=C[1];
  let sees=c.sees,decision=null;
  const table=[];
  Object.defineProperty(c,'sees',{enumerable:true,configurable:true,get:()=>sees,set(value){
    eq(decision,null);eq(P.own,true);
    const a=[c.px,c.py],b=[P.px,P.py],nodes=[c.node,P.node];
    const graph=crossing(...nodes.map(point)),moving=crossing(a,b),reverse=crossing(b,a);
    eq([reverse.solid,reverse.chiller],[moving.solid,moving.chiller]);
    eq(sim.los(...nodes),!graph.hits);
    eq(c.eP,Math.hypot(a[0]-b[0],a[1]-b[1]));
    const room=world.ROOM[P.node];
    const q={t:night.t,nodes,a,b,range:c.eP,path:c.dP,hidden:P.hidden,entering:P.entering,
      flash:P.flash,tablet:P.tablet,litRoom:night.roomLitEff(room)&&room===world.ROOM[c.node],
      knows:c.knowsHide,mode:c.mode,last:c.last,graph,moving,sees:value};
    decision={...q,old:sense(q,!graph.hits),sample:sense(q,!moving.hits),exact:sense(q,!moving.solid)};
    sees=value;
  }});
  for(const [i,beat] of ref.beats.entries()){
    eq(night.done,false);eq(beat.t,i*rules.dt);
    const start=night.posOf(c),node=c.node;
    decision=null;night.tick(beat.input);
    eq(night.t,beat.t);
    if(compare){
      eq([night.step,P.node,P.hidden,P.entering,night.told,night.sounds],
        [beat.rule,beat.guardNode,beat.hidden,beat.entering,beat.events,beat.noise]);
      for(const [j,actor] of C.entries()){
        const {id,awake,mode,node,sees,knowsHide,heardAt,heardHide,dP,eP}=actor;
        const {fromCover,...expected}=beat.actors[j];
        eq({id,awake,mode,at:night.posOf(actor),node,sees,knows:knowsHide,heard:heardAt,heardHide,path:dP,direct:eP},expected);
      }
    }
    eq(Boolean(decision),c.awake&&beat.t>=c.graceUntil);
    if(!decision)continue;
    const q=decision;
    eq(q.nodes[0],node);
    assert(q.a.every((v,j)=>Math.abs(v-start[j])<1e-10));
    eq(beat.step,i*per);
    const caught=night.told.some(e=>e.type==='caught'&&e.who==='lamp');
    const after={node:c.node,at:night.posOf(c),range:c.eP,path:c.dP,mode:c.mode,last:c.last,knows:c.knowsHide,caught};
    if(q.sees)eq([after.mode,after.last],['chase',P.node]);
    else if(q.mode==='chase'&&q.knows<0){
      assert(['goto','search'].includes(after.mode));eq(after.last,q.last);
    }
    table.push({...q,k:beat.step+1,after});
    if(night.done)break;
  }
  if(compare)eq(night.result.caughtBy,ref.summary.result?.caughtBy??null);
  return table;
}

export async function routes(){
  const {api}=await engine(),plans={},runs={};
  for(const m of order.slice(1)){
    const p=plans[m]=managed(m);
    const ref=await traceLever(api,p,plant);
    eq([p.seed,p.last,ref.summary.steps,per,hz],[12,ref.steps.length,ref.steps.length,15,60]);
    runs[m]=ref;
  }
  controls(plans);
  return runs;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const all=await routes();
  for(const [name,ref] of Object.entries(all)){
    const t=replay(ref),bad=t.filter(r=>r.sees!==!!r.exact.length);
    console.log('Replay',name,t.length,hash(t),JSON.stringify(bad.map(q=>q.t)));
    for(const q of t){
      assert.equal(q.sees,!!q.old.length);
      if(bad.includes(q)||!q.sample.length!==!q.exact.length||name==='check'&&q.t>=116.5&&q.t<=121||q.after.caught)
        console.log(name,JSON.stringify(q));
    }
  }
}
