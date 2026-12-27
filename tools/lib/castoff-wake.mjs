// R752. Throw onto either end of the cart. Does the Listener go for
// the bottles or the guard? Separate grip handedness, aim, landing
// time and the last left-stick sample. No creature or player edits.
// node tools/lib/castoff-wake.mjs left|right|drops
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {prepare} from './caddy-route.mjs';
import {hash,hz,per,active,sim,rules} from './listener-walk.mjs';
import {paces} from './unhook-wake.mjs';
import {copy as fixed} from './unhook-copy.mjs';
import {copy as before} from './drawbar-copy.mjs';
import {verify as drop} from './drawbar-wake.mjs';
import {mm} from './drawbar-check.mjs';
import {copy} from './castoff-copy.mjs';
import {departure,at,end,shift,land,flight} from './castoff-input.mjs';
import {compare} from './castoff-check.mjs';

const eq=assert.deepStrictEqual;
const aims=['swing','mirror'];
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b);
function separate(){
  for(const key of aims)for(const late of [false,true]){
    const [a,b,c]=paces.map(p=>departure(late,p,key));
    const last=at(b,3451).left;eq(last.axes[3],.42);last.axes[3]=0;
    eq(hash(a),hash(b));
    for(let s=3451;s<=3510;s++){
      const pad=at(c,s).left;
      eq([pad.axes[3],pad.buttons[3]],[.9,+(s===3451)]);
      pad.axes[3]=pad.buttons[3]=0;
    }
    eq(hash(a),hash(c));
  }
  for(const pace of paces){
    for(const key of aims){
      const a=departure(false,pace,key),b=departure(true,pace,key);
      // One extra sample of the stationary grip before the swing;
      // remove one duplicate at the other end of the same stroke.
      const first=1121+shift,still=land+3;
      eq(at(b,still),at(b,still+1));
      b.splice(b.length-1-end+first,1);
      b.splice(b.length-1-end+still,0,structuredClone(at(b,still)));
      eq(hash(a),hash(b));
    }
    for(const late of [false,true]){
      const a=departure(late,pace),b=departure(late,pace,'mirror');
      for(const [i,r] of b.entries())r.left.pos[0]=a[i].left.pos[0];
      eq(hash(a),hash(b)); // no difference in gaze, retreat, trigger or grip
    }
  }
}
export function outcome(r,key,late,pace){
  assert(aims.includes(key)&&paces.includes(pace));eq([active,hz,per],[3300,60,15]);
  const west=key==='mirror',side=west?'west':'east',target=west?1868:1976;
  const beat=s=>{const b=r.beats[s/per];eq([b.step,b.t],[s,s/hz]);return b;};
  const match=(s,...a)=>{const b=beat(s);eq([b.mode,b.player,b.last],a,side+' at '+s);};
  const [step,x,y,z]=r.landings[1],throwing=r.throws[1];
  eq([step,y,throwing.step,sim.nodeAt(x,z)],[land+Number(late),1,step-flight,target]);
  near(throwing.dir[0],west?-.72:.72);near(throwing.dir[1],.816132167);near(throwing.dir[2],.18);
  near(throwing.speed,1.103119084351865);
  const cue=r.beats.flatMap(b=>b.sounds.filter(e=>e.thing==='N12').map(e=>[b.step,e.what,e.kind,e.x,e.z]));
  eq(cue,[[3210,'landed','clatter',15.6,10.59],[late?3300:3285,'landed','clatter',west?15.1:16.1,10.71]]);
  for(let s=land;s<=3450;s+=per){
    if(!late||s<active)match(s,'patrol',null,403);
    else match(s,s===3450&&!west?'search':'hunt',false,target);
  }
  const start=beat(3450),foot=beat(3465),run=pace==='run',extra=pace==='step';
  near(start.guard[0],14);near(start.guard[1],11.25);near(start.guard[1],foot.guard[1]);
  const travel=start.guard[0]-foot.guard[0];
  near(travel,run?rules.player.run*per/hz:extra?rules.player.sneak/hz:0);
  eq(foot.pace,run?'run':extra?'sneak':'still');
  eq(foot.sounds.filter(e=>e.what==='steps').map(e=>e.pace),run||extra?[foot.pace]:[]);
  const caught=run?(!late?3615:west?3510:3525):late&&extra&&west?3465:null;
  const events=r.beats.flatMap(b=>b.told.filter(e=>b.step>3450&&e.who==='listener').map(e=>[b.step,e.type]));
  const search=r.beats.find(b=>b.step>=active&&b.mode==='search')?.step??null;
  if(caught){
    eq([foot.mode,foot.player,foot.heard],['hunt',true,foot.t]);
    eq([r.result.caughtBy,r.result.endT,r.steps],['listener',caught/hz,caught+1]);
    eq(events,[[3465,'hunt'],...(late?[[3465,'sting']]:[]),[caught,'caught']]);
    const hit=beat(caught);
    for(const what of ['scream','catch hit'])assert(hit.sounds.some(e=>e.what===what),what);
  }else{
    eq([r.result,r.steps,r.beats.at(-1).step],[null,end,end-per]);
    assert(foot.heard<foot.t&&!foot.player);
    if(late){
      assert(search>=3450&&search<end);
      const giveUp=search+hz*rules.listener.search;
      eq(events,[[giveUp,'giveup']]);
      for(let s=3465;s<end;s+=per){
        if(s<giveUp)match(s,s<search?'hunt':'search',false,target);
        else match(s,'patrol',null,target);
      }
    }else{
      eq(events,[]);eq(search,null);
      for(let s=3465;s<end;s+=per)match(s,'patrol',null,403);
    }
  }
  const distances=[start,foot].map(b=>mm(Math.hypot(...b.at.map((x,i)=>x-b.guard[i]))));
  return {key,side,late,pace,step,target,cue:cue[1],travel:mm(travel),distanceAtBeats:distances,
    event:events,search,caught:caught?caught/hz:null,last:r.beats.at(-1).t,
    guard:hash(r.beats.slice(0,3465/per+1).map(b=>[b.step,b.guard,b.pace]))};
}
async function run(pool,old,g,hand){
  separate();
  const log=[];
  for(const pace of paces)for(const key of aims)for(const late of [false,true]){
    const rows=departure(late,pace,key),release=land-flight+Number(late);
    const {r,record:v}=await compare(pool,old,g,hand,rows,release,shift);
    const h=outcome(r,key,late,pace);
    const take={hand,...h,physics:v.physics,check:hash(v),input:v.input,samples:v.counts,
      gap:v.now.peak,aligned:v.now.back-release,landing:v.landing.slice(1)};
    for(const other of log){
      if(pace===other.pace)eq(h.guard,other.guard);
      if(key===other.key)for(const k of ['gap','aligned','landing'])eq(take[k],other[k]);
    }
    console.log('Throw',hand,key,pace,Number(late),hash(take),JSON.stringify(take));log.push(take);
  }
  console.log('Verified',hand,log.length,hash(log));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const arg=process.argv[2],pool=await prepare(),old=await before(),g=await copy();
  console.log('Trial',hash(g.identity));
  if(arg==='drops'){
    // Compare against R750 as R751 did: this exercises the 351 mm
    // miss and a high re-grip with no sideways throw. The old chase,
    // including the extra-step catch at 58 s, is a separate control.
    const prior=await fixed();
    for(const hand of ['left','right']){
      const log=[];
      for(const pace of paces)for(const late of [false,true])log.push(await drop(pool,prior,g,hand,late,pace));
      console.log('Drops',hand,log.length,hash(log));
    }
  }else{
    assert(['left','right'].includes(arg));await run(pool,old,g,arg);
  }
}
