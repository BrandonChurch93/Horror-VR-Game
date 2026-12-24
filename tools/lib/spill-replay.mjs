// R673. Real J1 lever and J11 button using the room GLBs. Observe
// both the physical fingertip and the slower, authoritative job ticks.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {mount} from './tree-xr-armour.mjs';
import {plant,office} from './trolley-pass-play.mjs';
import {journey,through,alarm} from './spill-route.mjs';
import {hash,hz,per,nav,rules} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,r=x=>+x.toFixed(6);
export const play=(api,p)=>watch(api,p,false);
export const casework=(api,p)=>watch(api,p,true);
async function watch(api,p,extended){
  const extra=extended?['case_door','case_key']:[];
  const group=await mount(api,['breaker_lever','recorder_restart','recorder_lamp',...extra]);
  const panel=[],touch=[],status=[],cabinet=[];
  const simulate=extended?office:plant;
  const v=simulate({...api,buildThings(o){
    const t=api.buildThings(o);
    return {...t,show(s,n,...args){
      if(s.over)args[3]=undefined;
      return t.show(s,n,...args);
    }};
  },makeFix(o){
    const f=api.makeFix(o),{game}=o;o.scene.add(group);
    return {...f,step(b,h,flags){
      const used=f.step(b,h,flags);
      if(used){
        const c=b.focus.o.code;
        const jobs=extended?['J1','J11','J7']:['J1','J11'];
        assert(jobs.includes(c));eq(b.focus.job,jobs.indexOf(c));
        touch.push([b.steps+1,b.focus.job]);
      }
      return used;
    },frame(a){
      f.frame(a);
      const {pieces,hand}=f.state(),b=game.body.state,k=b.steps,n=game.session.night;
      eq([pieces.J1.real,pieces.J1.body],[true,'breaker_lever@J1']);
      if(k<alarm)return;
      const q=pieces.J11,s=q.parts[0],j=n.jobs.find(x=>x.code==='J11');
      eq([q.real,q.drawn,s.body,s.back],[true,false,'recorder_restart@J11',true]);
      const m=api.propBody(s.body);eq(m.parent,group);
      assert(Math.abs(m.position.z+.02-s.face[2])<1e-6);
      const d={k,t:n.t,outage:!!n.F.nocam,progress:j?.prog??null,fixed:j?.fixedAt??null,
        signal:game.things.tellLight().tells.find(x=>x.code==='J11').set,cam:b.cam};
      status.push(d);
      if(k>=p.labels.backAtJob&&(!extended||k<=p.labels.secondScreen))panel.push({...d,tip:hand?.tip?.map(r),depth:r(s.fromRest??0),
        travel:r(s.value),pressed:q.pressed,use:q.use,side:r(s.side??0)});
      if(extended&&n.jobs.length===3){
        const a=pieces.J7,j=n.jobs[2],[door,key]=a.parts;
        eq([j.code,a.real,a.adopted,a.told,a.drawn,door.body,key.body],
          ['J7',true,true,true,false,'case_door@J7','case_key@J7']);
        for(const part of a.parts)eq(api.propBody(part.body).parent,group);
        cabinet.push({k,work:j.prog,fixed:j.fixedAt,part:structuredClone(a),
          light:game.things.tellLight().tells.find(x=>x.code==='J7').set});
      }
    }};
  }},p);
  const charged=new Map(touch);eq(charged.size,touch.length);
  for(const b of v.beats)eq(b.input.fix,charged.get(b.step)??-1,'job at '+b.step);
  return {...v,status,panel,touch,...extended?{cabinet}:{}};
}
export function describe(x){
  const {summary:s,plan:p,events,steps,frames,panel,beats}=x;
  const closest=id=>beats.filter(b=>b.step>p.depart).map(b=>{
    const a=b.actors.find(c=>c.id===id);return [r(a.direct),b.t,a.mode,a.at.map(r)];
  }).sort((a,b)=>a[0]-b[0])[0];
  const path=p.grab?p.legs.filter(([,k])=>k<=steps.length):[];
  const miss=path.map(([,k,,[x,z]])=>r(Math.hypot(steps[k-1][0]-x,steps[k-1][1]-z)));
  return {body:s.body,rules:s.rules,steps:s.steps,time:s.t,events:events.filter(e=>e.step>through),
    uses:s.uses.slice(-2),changes:s.changes.slice(-3),end:steps.at(-1),prompt:frames.at(-1).prompt,
    atJob:p.labels.backAtJob,legs:miss.length,miss:Math.max(0,...miss),lamp:closest('lamp'),listener:closest('listener'),
    hits:beats.filter(b=>b.input.fix===1).length,press:panel.find(a=>a.k===p.labels.backReach),after:x.status.at(-1)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const [i,s] of process.argv.slice(2).entries()){
    const p=journey(JSON.parse(s)),v=await play(api,p);
    console.log('Replay',s,JSON.stringify(describe(v)));
    if(!i){
      console.log('Prefix',hash(v.steps.slice(0,through)),hash(v.beats.filter(b=>b.step<=through)),hash(v.events.filter(e=>e.step<=through)));
      for(const f of v.frames)if(f.k>=alarm&&f.k<=p.labels.outsideBoilers&&f.label)
        console.log(f.k,f.label,f.phase,f.cur?.held,f.cur?.d,f.pulses,f.x,f.z,f.yaw,f.prompt);
    }
  }
}
