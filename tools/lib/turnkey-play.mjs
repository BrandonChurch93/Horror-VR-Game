// Controller-only witness. Keep the old phone and locker observers
// byte-identical. Mount all three moving room parts in ONE registry.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {mount} from './tree-xr-armour.mjs';
import {playCover} from './earpiece-replay.mjs';
import {engine} from './dock-throw-replay.mjs';
import {hash} from './listener-walk.mjs';
import {route,alarm,approachEnd} from './turnkey-route.mjs';
const eq=assert.deepStrictEqual;
export async function play(api,plan){
  const cabinet=[],charges=[];
  let group;
  const result=await playCover({...api,async loadProps(index,base){
    // Complete the R719 fixture load and verify its readbacks first.
    // loadProps resets the registry, so the final mount must contain
    // the handset too. Neither call creates a synthetic repair part.
    const old=await api.loadProps(index,base);
    eq(old.standIns,[]);assert(Object.hasOwn(index,'phone_handset'));
    group=await mount(api,['phone_handset','case_door','case_key']);
    return {...old,group};
  },makeFix(o){
    const f=api.makeFix(o),{game}=o;
    return {...f,step(b,h,flags){
      const earned=f.step(b,h,flags);
      if(earned){
        eq(b.focus.o.code,['J2','J9','J7'][b.focus.job]);
        charges.push([b.steps+1,b.focus.job]);
      }
      return earned;
    },frame(a){
      f.frame(a);
      const k=game.body.state.steps,n=game.session.night;
      if(k<=alarm||game.session.over)return;
      const j=n.jobs[2],part=f.state().pieces.J7,[d,t]=part.parts;
      eq([j.code,part.real,part.adopted,part.told,part.drawn,d.body,t.body],
        ['J7',true,true,true,false,'case_door@J7','case_key@J7']);
      for(const p of part.parts)assert(api.propBody(p.body).parent===group);
      cabinet.push({k,work:j.prog,fixed:j.fixedAt,part:structuredClone(part),
        light:game.things.tellLight().tells.find(x=>x.code==='J7').set});
    }};
  }},plan);
  const credit=new Map(charges);eq(credit.size,charges.length);
  for(const b of result.beats)eq(b.input.fix,credit.get(b.step)??-1,'repair '+b.step);
  return {...result,cabinet,charges};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const mode of ['run','sneak']){
    const p=route(mode),v=await play(api,p);
    console.log(mode,p.commands,p.caseAt,p.samples,p.last,p.rows.length);
    console.log('Summary',JSON.stringify(v.summary));
    console.log('Events',JSON.stringify(v.events.filter(q=>q.step>alarm)));
    console.log('Case',hash(v.cabinet),v.charges.filter(([k,i])=>i===2));
    for(const f of v.frames)if(f.k>=approachEnd&&f.label&&!/-(approach-grip|shut|lock|step-back-from-key|lower-list|raise-list|release-handle)$/.test(f.label))
      console.log(f.k,f.t,f.label,f.phase,f.x,f.z,f.yaw,f.focus,f.prompt,f.tablet);
  }
}
