// R691. Each case first passes on the actual visit. A changed copy
// must fail a specific family of checks, without touching the archive.
// node tools/lib/bellwire-guards.mjs [recording] [R690 recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha} from './listener-walk.mjs';
import {same,flap,activity,handset,ending,paired} from './bellwire-check.mjs';
import {notifications} from './bellwire-eyes.mjs';
import {stereo} from './awning-eyes.mjs';
import {control,open} from './bellwire-run.mjs';
import {play} from './bellwire-play.mjs';
import {schedule} from './bellwire-live.mjs';
import {order,contacts,from} from './bellwire-route.mjs';
const eq=assert.deepStrictEqual;
const row=(v,k)=>v.log.find(r=>r.game.steps===k);
const shot=(v,k)=>v.shots.find(s=>s.step===k);
const rule=(v,k)=>v.beats.find(b=>b.step===k);
export async function challenge({result},base){
  const labels=[],original=paired(result),{api}=await engine();
  function reject(name,fn){
    assert.throws(fn,{code:'ERR_ASSERTION'},name);
    assert(!labels.includes(name));labels.push(name);
  }
  for(const id of order){
    const {v,observations}=result[id],p=schedule(id),ref=await play(api,p);
    const sig=hash(v),[touch,take,before,pulse]=p.flap,contact=contacts[id],actor=id==='now'?1:0;
    const test=(check,changes)=>{
      const good=check(v);
      for(const [name,change] of changes){
        const copy=structuredClone(v);
        change(copy);
        assert.notEqual(hash(copy),sig,name+' did not change data');
        reject(id+': '+name,()=>check(copy));
      }
      eq(check(v),good);eq(hash(v),sig);
    };
    test(c=>same(c,base.v),[
      ['fork drift',c=>{row(c,from).game.x+=.001;}],
      ['earlier camera image',c=>{shot(c,16275).frames[0].rgb=shot(c,from).frames[0].rgb;}]
    ]);
    test(notifications,[
      ['old fault on glove',c=>{row(c,16275).tabletWords.lines[1]=row(c,5809).tabletWords.lines[1];}],
      ['old fault on display',c=>{shot(c,16275).draw.strip[1]='Nothing broken right now.';}],
      ['lost feed',c=>{c.cameras.pop();}]
    ]);
    test(c=>flap(c,p),[
      ['hand drift',c=>{row(c,touch).controls.left.pos[0]+=.001;}],
      ['open hand',c=>{row(c,take).controls.left.buttons[1]=0;}],
      ['early exit',c=>{row(c,before).intent.use=true;}],
      ['stationary bar',c=>{shot(c,pulse).partPose[14]=shot(c,touch).partPose[14];}],
      ['exit repeated',c=>{c.log.at(-1).pulses++;}]
    ]);
    test(activity,[
      ['phone marked fixed',c=>{rule(c,16170).jobs[1][1]=269.5;}],
      ['lost wake',c=>{rule(c,16200).events=rule(c,16200).events.filter(e=>e.type!=='wake');}],
      ['lost sight at contact',c=>{rule(c,contact-1).witness.cast[actor].sees=false;}],
      ['wrong phone credit',c=>{rule(c,contact-1).progress[1][1]+=.25;}]
    ]);
    test(c=>ending(c,ref),[
      ['wrong killer',c=>{c.interruption.result.caughtBy='listener';}],
      ['premature cut',c=>{c.log.at(-2).caught.black=true;}]
    ]);
    if(id==='now')test(c=>handset(c,ref),[
      ['grip not registered',c=>{row(c,17807).phone.held=false;}],
      ['stale countdown',c=>{row(c,17940).prompt=row(c,17807).prompt;}],
      ['still handset',c=>{row(c,17940).phone.angle=0;}],
      ['mesh drift',c=>{shot(c,17926).partPose[12]+=.001;}],
      ['false green light',c=>{row(c,17926).signal.colour='#00ff00';}],
      ['last credit lost',c=>{row(c,contact).alerts[1].worked-=.25;}]
    ]);
    const at=(k,t=0)=>observations.find(a=>a.s.step===k&&(a.s.age??0)===t);
    const layers=id==='now'?[[at(17807),'noPhone'],[at(17940),'bareLamp'],[at(contact,42),'noLamp']]:
      id==='later'?[[at(pulse),'noFlap'],[at(take),'noGloves'],[at(16275),'clear']]:
      [[at(contact-1),'pursuer'],[at(contact,42),'live'],[at(contact,85),'again']];
    for(const [a,key] of layers){
      const good=stereo(a,p),old=sha(a.b[key]);
      for(const e of [0,1]){
        const rgb=Buffer.from(a.b[key]);
        rgb[((320*2+e)*640+320)*3+1]^=1;
        reject(id+': '+key+' pixel '+(e?'right':'left'),()=>stereo({...a,b:{...a.b,[key]:rgb}},p));
        eq(sha(a.b[key]),old);
      }
      eq(stereo(a,p),good);
    }
  }
  const wrong=structuredClone(result.clear.v);
  row(wrong,20326).game.z+=.001;
  reject('different path after waiting',()=>paired({...result,clear:{v:wrong}}));
  eq(paired(result),original);
  eq(labels.length,3*(2+3+5+4+2+6)+6+1);
  return labels;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...extra]=process.argv.slice(2);eq(extra,[]);
  const base=await control(prior),archive=await open(dir,base),list=await challenge(archive,base);
  console.log('Refused',list.length,'corruptions',hash(list),JSON.stringify(list));
}
