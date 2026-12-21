// R555. Headless controls for the first walk. Each case is an entire
// night from the title through the test, using the actual controller
// reader. No action injection, teleporting, re-seeding mid-game or
// touching the scene. These are not additional browser recordings.
// node tools/lib/tree-xr-guards.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {run,compareRoles} from './tree-xr-replay.mjs';
import {route,hands} from './tree-xr-route.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
export const variants=['normal','trigger','early-grip','still','wrong-way','entry-short',
  'never-release','exit-trigger','exit-short'];
const entry=variants.slice(1,6);
function planFor(hand,name){
  const p=route(hand),label=k=>p.timeline.find(q=>q.label===k).i;
  const {rows}=p,hold=rows[label('grasp')][hand],normal=structuredClone(rows);
  for(const {i} of p.timeline){
    const ctrl=rows[i][hand];
    if(name==='early-grip'&&i>=label('west')&&i<label('grasp'))ctrl.buttons[1]=1;
    if(i>=label('grasp')&&i<=label('waiting')){
      // Do not alter any axes, turn, head rotation, flashlight or step.
      if(name==='trigger'){ctrl.buttons[0]=1;ctrl.buttons[1]=0;}
      if(name==='still')ctrl.pos=[...hold.pos];
      if(name==='wrong-way')ctrl.pos[0]=Math.fround(2*hold.pos[0]-ctrl.pos[0]);
      if(name==='entry-short'&&i>=label('slide'))ctrl.pos=[...rows[label('short')][hand].pos];
    }
    if(entry.includes(name)&&i>label('waiting')){
      // A player who failed to slide never reaches for the inside
      // handle. In particular don't complete the short/still cases
      // with the first movement of that reach at step 2581.
      const end=rows[label('waiting')][hand];
      ctrl.pos=[...end.pos];ctrl.buttons.splice(0,2,...end.buttons.slice(0,2));
    }
    if(name==='never-release'&&i===label('release'))ctrl.buttons[1]=1;
    if(i>=label('regrip')&&i<=label('leaving')){
      if(name==='exit-trigger'){ctrl.buttons[0]=1;ctrl.buttons[1]=0;}
      if(name==='exit-short'&&i>=label('exit-slide'))ctrl.pos=[...rows[label('exit-short')][hand].pos];
    }
    const saved=normal[i][hand];
    eq({...rows[i],[hand]:{...ctrl,pos:saved.pos,buttons:saved.buttons}},normal[i]);
    eq(ctrl.buttons.slice(2),saved.buttons.slice(2));
  }
  const commands=hash(rows);eq(commands===p.commands,name==='normal');
  return {...p,commands};
}
export async function verify(){
  const {api}=await engine(),items=[],left=new Map();
  for(const hand of hands){
    const paths=[];
    for(const name of variants){
      const p=planFor(hand,name),r=run(api,p),s=r.summary,frames=r.frames;
      const frame=k=>frames.find(q=>q.label===k),last=frames.at(-1);
      const before=hash(r.steps.slice(0,2504));
      paths.push(before);
      eq([s.offer,s.warning,frame('hover').near,frame('hover').cur.held],[2481,39,true,false]);
      const start=frame('grasp'),slide=frame('slide');
      eq(start.cur.held,!['trigger','early-grip'].includes(name));
      if(entry.includes(name)){
        eq([s.uses,s.changes,slide.pulses],[[],[],0],hand+' '+name);
        // Staying outside is not a late entry. The guard has not moved
        // into the opening, so contact is one rules update later.
        eq([s.result?.caughtBy,s.steps,s.t,last.phase],['listener',2626,43.75,'free'],hand+' '+name);
        if(name==='entry-short')assert(Math.abs(slide.cur.d-.199)<1e-6);
        else assert(Math.abs(slide.cur.d)<1e-6);
      }else{
        const escaped=name==='normal';
        eq(s.result,null);eq(s.steps,3860);
        eq(s.uses,escaped?[[2535,'free'],[3761,'hidden']]:[[2535,'free']]);
        eq([frame('closed-slide').pulses,frame('exit-short').pulses],[1,1]);
        eq(last.phase,escaped?'free':'hidden');
        eq(frame('regrip').cur.held,escaped||name==='exit-short');
        if(name==='exit-short')assert(Math.abs(frame('exit-slide').cur.d-.149)<1e-6);
      }
      let mirror;
      if(hand==='left')left.set(name,r);
      else{
        const other=left.get(name);
        eq(other.steps,r.steps,name);eq(other.events,r.events,name);
        eq(other.publicResult,r.publicResult,name);eq(other.summary.result,s.result,name);
        eq(other.summary.uses,s.uses,name);eq(other.summary.changes,s.changes,name);
        assert.notEqual(other.summary.rules,s.rules,'raw beam hashes should differ');
        mirror=compareRoles(other.beats,r.beats,r.steps);
        left.delete(name);
      }
      items.push({hand,name,commands:p.commands,before,held:start.cur.held,mirror,
        travel:slide.cur.d,uses:s.uses,changes:s.changes,step:s.steps,end:s.t,
        phase:last.phase,caught:s.result?.caughtBy??null,catchWhile:s.result?.catchWhile??null,
        body:s.body,rules:s.rules});
    }
    eq(new Set(paths).size,1);
  }
  eq(left.size,0);eq(items.length,2*variants.length);
  return items;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const items=await verify();
  console.log(JSON.stringify(items));console.log('Verified tree inputs',hash(items));
}
