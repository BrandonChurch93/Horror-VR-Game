// R692. Damage copies only, one fact at a time. A matching file
// digest alone would not prove that the handset or LCD was correct.
// node tools/lib/switchback-guards.mjs [recording] [R691 recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {stereo} from './awning-eyes.mjs';
import {from as exit} from './bellwire-route.mjs';
import {flap} from './bellwire-check.mjs';
import {order,from,green,look,last,windows} from './switchback-route.mjs';
import {control,open} from './switchback-run.mjs';
import {same,activity,handset,ending,paired} from './switchback-check.mjs';
import {notifications,signal} from './switchback-eyes.mjs';
import {play,take,original,travel} from './switchback-play.mjs';
import {schedule} from './switchback-live.mjs';
const eq=assert.deepStrictEqual;
const row=(v,k)=>v.log.find(r=>r.game.steps===k);
const shot=(v,k)=>v.shots.find(s=>s.step===k);
const rule=(v,k)=>v.beats.find(b=>b.step===k);

export async function challenge({result},base){
  const {api}=await engine(),prior=await original(api),pair=paired(result),labels=[];
  const reject=(name,fn)=>{
    assert.throws(fn,{code:'ERR_ASSERTION'},name);
    assert(!labels.includes(name));labels.push(name);
  };
  for(const id of order){
    const {v,observations}=result[id],p=schedule(id),ref=await play(api,p);
    const sig=hash(v),[touch,grip,short,pulse]=p.flap;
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
      ['changed starting point',c=>{row(c,from).game.x+=.001;}],
      ['wrong first tablet image',c=>{shot(c,16275).frames[0].rgb=shot(c,from).frames[0].rgb;}],
      ['different grip input',c=>{row(c,take).controls.left.pos[1]+=.001;}]
    ]);
    test(c=>flap(c,p,exit),[
      ['early open hand',c=>{row(c,grip).controls.left.buttons[1]=0;}],
      ['premature exit',c=>{row(c,short).intent.use=true;}],
      ['still edge',c=>{shot(c,pulse).partPose[14]=shot(c,touch).partPose[14];}]
    ]);
    test(activity,[
      ['free credit',c=>{rule(c,17565).progress[1][1]=.25;}],
      ['dropped quarter',c=>{rule(c,17700).input.fix=-1;}],
      ['early green',c=>{rule(c,green-1-per).jobs[1][1]=296.5;}],
      ['lost completion',c=>{rule(c,green-1).events=[];}],
      ['extra credit',c=>{rule(c,green-1+per).progress[1][1]+=.25;}],
      ['lost hunt',c=>{rule(c,17910).events=[];}],
      ['missed sight',c=>{rule(c,last-1).witness.cast[1].sees=false;}]
    ]);
    test(c=>handset(c,ref),[
      ['not held',c=>{row(c,take).phone.held=false;}],
      ['skipped hinge',c=>{row(c,17686).phone.angle=0;}],
      ['wrong transform',c=>{shot(c,17791).partPose[12]+=.001;}],
      ['premature release',c=>{row(c,green-1).controls.left.buttons[1]=0;}],
      ['red after repair',c=>{row(c,green).signal.colour='#ff2a1a';}],
      ['stale countdown',c=>{row(c,green).prompt=row(c,take).prompt;}],
      ['receiver not returned',c=>{row(c,green+per).phone.angle=10;}],
      ['lost final credit',c=>{row(c,last).alerts[1].worked-=.25;}]
    ]);
    test(notifications,[
      ['early clear',c=>{row(c,16275).tabletWords.lines[1]='Nothing broken right now.';}],
      ['stale glove',c=>{row(c,17911).tabletWords.lines[1]=row(c,16275).tabletWords.lines[1];}],
      ['stale strip',c=>{shot(c,17911).draw.strip[1]=shot(c,16275).draw.strip[1];}],
      ['missing refresh',c=>{c.cameras.pop();}]
    ]);
    test(c=>ending(c,ref),[
      ['wrong creature',c=>{c.interruption.result.caughtBy='listener';}],
      ['cut before black',c=>{c.log.pop();}],
      ['erased repair',c=>{c.interruption.result.jobsFixed--;}]
    ]);
    const walk=travel(ref,prior);
    const steps=ref.steps.slice();
    steps[from]=[...steps[from]];steps[from][0]+=.01;
    // Keep the new digest consistent, forcing the physical movement
    // check itself to reject the jump rather than an old receipt.
    reject(id+': moved sideways',()=>travel({...ref,steps,summary:{...ref.summary,body:hash(steps)}},prior));
    eq(travel(ref,prior),walk);
    const at=(k,t=0)=>observations.find(a=>a.s.step===k&&(a.s.age??0)===t);
    const layers=[[at(take),'noPhone'],[at(green),'live'],[at(17911),'clearLamp'],
      [at(17926),'clear'],[at(last,42),'noLamp'],[at(last,85),'again']];
    for(const [a,key] of layers){
      const good=stereo(a,p,windows),old=sha(a.b[key]);
      for(const e of [0,1]){
        const rgb=Buffer.from(a.b[key]);
        rgb[((320*2+e)*640+320)*3+1]^=1;
        reject(id+': '+key+' pixel '+(e?'right':'left'),()=>stereo({...a,b:{...a.b,[key]:rgb}},p,windows));
        eq(sha(a.b[key]),old);
      }
      eq(stereo(a,p,windows),good);
    }
    // Test the projected pixels independently of the RGB seals.
    for(const k of [green-1,green]){
      const a=at(k),good=signal(a);
      for(const [e,reading] of good.readings.entries()){
        const [x,y]=reading.centre,rgb=Buffer.from(a.b.live);
        rgb.set(k===green?[230,0,0]:[0,250,150],3*((2*y+e)*640+x));
        reject(id+': false signal '+k+' eye '+e,()=>signal({...a,b:{...a.b,live:rgb}}));
      }
      eq(signal(a),good);
    }
  }
  for(const [name,change] of [
    ['extra input',r=>{row(r,look+hz).controls.right.axes[2]=-1;}],
    ['missing turn',r=>{row(r,look).controls.right.axes[2]=0;}],
    ['wrong aisle position',r=>{row(r,17940).game.z+=.01;}],
    ['new patrol',r=>{rule(r,17925).witness.cast[1].direct+=.1;}]
  ]){
    const v=structuredClone(result.look.v);change(v);
    reject(name,()=>paired({...result,look:{v}}));
  }
  eq(paired(result),pair);
  eq(labels.length,2*(3+3+7+8+4+3+1+12+4)+4);
  return labels;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...extra]=process.argv.slice(2);eq(extra,[]);
  const base=await control(prior),archive=await open(dir,base),list=await challenge(archive,base);
  console.log('Refused',list.length,'corruptions',hash(list),JSON.stringify(list));
}
