// R659. Record actual fix and rule states. Nothing on this side of the
// recorder steers a button, hand, patrol, job, or line of travel.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {mount} from './tree-xr-armour.mjs';
import {run} from './tree-xr-replay.mjs';
import {relay} from './relay-route.mjs';
import {hash,hz,rules} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,r=x=>+x.toFixed(6);
export async function play(api,plan){
  // The R661 continuation needs the two room-bound J7 parts. Do not
  // change the registry for the older title-to-office recordings.
  const extra=plan.watchCase===true?['case_door','case_key']:[];
  const group=await mount(api,['recorder_restart','recorder_lamp',...extra]);
  const panels=[],observed=[],cabinet=[];
  const a=run({...api,makeFix(args){
    const {game,scene}=args;scene.add(group);
    const fix=api.makeFix(args);let hooked=false;
    return {...fix,frame(opts){
      fix.frame(opts);
      const b=game.body.state,k=b.steps,n=game.session.night;
      if(!hooked){
        hooked=true;
        game.session.onStep(()=>{
          if(b.steps<9436)return;
          observed.push({k:b.steps,t:n.t,outage:!!n.F.nocam,
            who:n.C.map(c=>[c.id,c.mode,c.heardAt,c.sees,c.lit,r(c.dP),...n.posOf(c).map(r)])});
        });
      }
      if(k<9436)return;
      const v=fix.state(),p=v.pieces.J11,s=p.parts[0],j=n.jobs.find(x=>x.code==='J11');
      eq([v.pieces.J4.real,p.real,p.drawn,s.body,s.kind,s.back],[true,true,false,'recorder_restart@J11','button',true]);
      const m=api.propBody(s.body);eq(m.parent,group);
      assert(Math.abs(m.position.z+.02-s.face[2])<1e-6&&Math.abs(m.position.z-36.18-s.value)<1e-6);
      panels.push({k,t:n.t,tip:v.hand?.tip?.map(r),travel:r(s.value),depth:r(s.fromRest??0),
        pressed:p.pressed,use:p.use,work:j?.prog??null,fixed:j?.fixedAt??null,
        outage:!!n.F.nocam,signal:game.things.tellLight().tells.find(x=>x.code==='J11').set,cam:b.cam});
      if(extra.length&&k>=31021){
        const q=v.pieces.J7,j=n.jobs.find(x=>x.code==='J7'),[door,key]=q.parts;
        eq([q.real,q.adopted,q.told,q.drawn,door.body,key.body],
          [true,true,true,false,'case_door@J7','case_key@J7']);
        for(const d of q.parts)assert(api.propBody(d.body).parent===group);
        cabinet.push({k,work:j.prog,fixed:j.fixedAt,part:structuredClone(q),
          light:game.things.tellLight().tells.find(x=>x.code==='J7').set});
      }
    }};
  }},plan);
  return {...a,observed,panels,...(extra.length?{cabinet}:{})};
}
export function report(a){
  const {summary:s,steps,beats,events,observed,frames,panels,plan:p}=a;
  const travel=steps.slice(18766).reduce((sum,[x,z,,,pace,phase],i)=>{
    const [x0,z0]=steps[18765+i],d=Math.hypot(x-x0,z-z0);eq(phase,'free');
    assert(d<=(pace==='still'?0:rules.player[pace])/hz+1e-7);return sum+d;
  },0);
  const changes=observed.flatMap(({k,t,who},i)=>who.flatMap(([id,m],j)=>m!==observed[i-1]?.who[j][1]?[[k,t,id,m]]:[]));
  return {inputs:p.commands,body:s.body,rules:s.rules,oldBody:hash(steps.slice(0,18766)),oldRules:hash(beats.slice(0,1252)),
    steps:s.steps,t:s.t,travel:r(travel),result:s.result?.caughtBy??null,changes,
    events:events.filter(e=>e.step>9436),jobs:beats.at(-1).jobs,fix:beats.filter(e=>e.input.fix===1).length,
    heard:beats.at(-1).heard,frame:frames.at(-1).k,tip:panels.find(x=>x.k===p.labels['J11-hold-1'])};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const spec of process.argv.slice(2)){
    const p=relay(JSON.parse(spec)),a=await play(api,p);
    console.log('Visit',spec,JSON.stringify(report(a)));
    for(const q of a.frames)if(q.k>18766&&q.label&&!/hold-(?!1$|16$|31$|32$)/.test(q.label))
      console.log(q.label,q.k,q.t,r(q.x),r(q.z),r(q.yaw*180/Math.PI),q.pace,q.focus??'',q.prompt);
    console.log('End',JSON.stringify(a.panels.at(-1)),JSON.stringify(a.observed.at(-1)));
  }
}
