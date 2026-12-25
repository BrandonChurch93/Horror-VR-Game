// R693. Challenge the event, motion and visibility checks independently.
// The saved recordings and the unmodified observations are read only.
// node tools/lib/bolt-guards.mjs [recording] [R692 recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha,per} from './listener-walk.mjs';
import {stereo} from './awning-eyes.mjs';
import {signal} from './switchback-eyes.mjs';
import {order,from,cut,watch,pass} from './bolt-route.mjs';
import {schedule} from './bolt-live.mjs';
import {control,open} from './bolt-run.mjs';
import {play,control as previous,travel} from './bolt-play.mjs';
import {same,handset,handle,activity,ending,paired} from './bolt-check.mjs';
import {hinge,aperture,notifications} from './bolt-eyes.mjs';
const eq=assert.deepStrictEqual;
// The outer records intentionally have shared data. Replace just one
// row with a private copy and require that a check actually reject it.
function replace(v,key,find,damage){
  const rows=v[key].slice(),i=rows.findIndex(find);assert(i>=0);
  const a=structuredClone(rows[i]),before=hash(a);
  damage(a);assert.notEqual(hash(a),before,'inert challenge '+key+' '+i);
  rows[i]=a;
  return {...v,[key]:rows};
}
const row=(k,f)=>v=>replace(v,'log',r=>r.game.steps===k,f);
const shot=(k,f)=>v=>replace(v,'shots',s=>s.step===k,f);
const rule=(k,f)=>v=>replace(v,'beats',b=>b.step===k,f);
export async function challenge({result},base){
  const {api}=await engine(),prior=await previous(api),pair=paired(result),labels=[];
  const reject=(name,fn)=>{
    assert.throws(fn,{code:'ERR_ASSERTION'},name);
    assert(!labels.includes(name));labels.push(name);
  };
  for(const id of order){
    const {v,observations}=result[id],p=schedule(id),ref=await play(api,p),sig=hash(v);
    const {atLocker:stop,gripH6:take,leavePhone:start}=p.labels,{request,receive}=p.opts;
    const late=id==='tablet',short=request-1;
    const test=(check,changes)=>{
      const good=check(v);
      for(const [name,make] of changes){
        const damaged=make(v);
        reject(id+': '+name,()=>check(damaged));
      }
      eq(check(v),good);
    };
    test(c=>same(c,base.v),[
      ['different flap input',row(16356,r=>{r.controls.left.pos[0]+=.001;})],
      ['earlier repair',row(from-1,r=>{r.alerts[1].worked=4;})],
      ['different green image',shot(from,s=>{s.frames[0].rgb='wrong';})],
      ['locked Staff room',rule(from-1,b=>{b.witness.staff=0;})]
    ]);
    test(c=>handset(c,ref),[
      ['different hinge',shot(from-1,s=>{s.partPose[12]+=.001;})],
      ['released before green',row(from,r=>{r.phone.held=false;})],
      ['stuck after release',row(start,r=>{
        const q=r.phone;q.local+=.001;q.value=q.angle=q.local*q.sweep;
      })],
      ['lost repair',row(stop,r=>{r.alerts[1].worked-=.25;})],
      ['second receiver pickup',row(take,r=>{r.phone.takes++;})]
    ]);
    test(c=>handle(c,p),[
      ['other focus',row(stop,r=>{r.game.focus.i=11;})],
      ['closed on approach',row(stop,r=>{r.controls.left.buttons[1]=1;})],
      ['lost last stride',row(stop,r=>{r.controls.left.axes[2]=0;})],
      ['wrong arrival sample',row(stop,r=>{r.grasp.grip[0]+=.001;})],
      ['missed squeeze',row(take,r=>{r.cur.held=false;})],
      ['trigger substitution',row(take,r=>{r.controls.left.buttons[0]=1;})],
      ['wrong tracked grip',row(short,r=>{r.raw[2]+=.001;})],
      ['untracked motion',row(short,r=>{r.intent.hand[2]+=.001;})],
      ['body-assisted pull',row(short,r=>{r.game.z+=.001;})],
      ['straight handle',row(short,r=>{r.bar[0]=r.cur.rest[0];})],
      ['early threshold',row(short,r=>{r.cur.spent=true;})],
      ['false pulse',row(short,r=>{r.intent.use=true;})],
      ['no opening',row(request,r=>{r.cur.d=0;})],
      ['lost request',row(request,r=>{r.intent.use=false;})],
      ['extra pulse',row(receive,r=>{r.pulses++;})],
      ['late acceptance',rule(receive-1,b=>{b.input.hide=-1;})]
    ]);
    test(c=>activity(c,p),[
      ['lost green',rule(from-1,b=>{b.events=[];})],
      ['additional use',rule(receive-1-per,b=>{b.input.hide=5;})],
      ['forced cover',rule(receive-1,b=>{b.witness.hidden=5;})],
      ['wrong locker',rule(receive-1,b=>{b.input.hide=11;})],
      ['flashlight assistance',rule(17910,b=>{b.input.flash=true;})],
      ['changed tablet',rule(17910,b=>{b.input.tablet=!b.input.tablet;})],
      ['changed sight',rule(17910,b=>{b.witness.cast[1].sees=!late;})],
      ['guard moved after input',rule(17910,b=>{b.witness.guard[0]+=.1;})],
      ['post-move range substituted',rule(17910,b=>{b.witness.cast[1].direct+=.1;})],
      ['wrong side of obstruction',rule(17895,b=>{b.witness.cast[1].at[0]+=1;})],
      ['search substituted',rule(receive-1,b=>{b.witness.cast[1].mode='search';})],
      ['found locker',rule(receive-1,b=>{b.witness.cast[1].knows=5;})],
      ...late?[
        ['contact out of range',rule(cut-1,b=>{b.witness.cast[1].path=2;})],
        ['premature contact',rule(receive-1,b=>{b.witness.cast[1].path=0;})]
      ]:[
        ['no hide event',rule(p.opts.inside-1,b=>{b.events=[];})],
        ['patrol stopped',rule(watch-1,b=>{b.witness.cast[1].mode='goto';})]
      ]
    ]);
    test(notifications,[
      ['wrong earlier strip',shot(16275,s=>{s.draw.strip[1]='Nothing broken right now.';})],
      ['lost feed',c=>({...c,cameras:c.cameras.slice(0,-1)})],
      ...late?[['stale fault',shot(17911,s=>{s.draw.strip[1]='Broken: Phone (Staff room)';})]]:[]
    ]);
    test(c=>ending(c,ref),late?[
      ['caught outside',row(cut,r=>{r.game.phase='free';})],
      ['short lunge',c=>({...c,log:c.log.slice(0,-1)})],
      ['other hunter',c=>({...c,interruption:{...c.interruption,result:{...c.interruption.result,caughtBy:'listener'}}})]
    ]:[
      ['wrong hiding place',row(watch,r=>{r.player.hidden='H12';})],
      ['mask missing',row(pass[0],r=>{r.hide.on=false;})],
      ['short patrol',c=>({...c,log:c.log.slice(0,-1)})]
    ]);
    const measured=travel(ref,prior);
    for(const [name,k,j] of [['sidestep',start+8,0],['extra turn',start+31,2],['jump into locker',receive+3,1]]){
      const steps=ref.steps.slice();steps[k-1]=steps[k-1].slice();steps[k-1][j]+=.001;
      const summary={...ref.summary,body:hash(steps)};
      reject(id+': '+name,()=>travel({...ref,steps,summary},prior));
    }
    eq(travel(ref,prior),measured);
    const at=(k,age=0)=>observations.find(a=>a.s.step===k&&(a.s.age??0)===age);
    const layers=[[at(from),'live'],[at(take),'noHands'],[at(short),'noEdge'],[at(request),'noDoor'],
      ...late?[[at(17911),'clearLamp'],[at(cut,42),'noLamp'],[at(cut,85),'again']]:
        [[at(pass[0]),'through'],[at(pass.at(-1)),'throughLamp'],[at(watch),'noLamp']]];
    for(const [a,key] of layers){
      const good=stereo(a,p,p.windows),old=sha(a.b[key]);
      for(const e of [0,1]){
        const rgb=Buffer.from(a.b[key]);rgb[((320*2+e)*640+320)*3+1]^=1;
        reject(id+': '+key+' pixel '+(e?'right':'left'),()=>stereo({...a,b:{...a.b,[key]:rgb}},p,p.windows));
        eq(sha(a.b[key]),old);
      }
      eq(stereo(a,p,p.windows),good);
    }
    // Neither the light nor the geometry checks rely on a file hash.
    for(const k of [from-1,from]){
      const a=at(k),good=signal(a);
      for(const [e,reading] of good.readings.entries()){
        const [x,y]=reading.centre,rgb=Buffer.from(a.b.live);
        rgb.set(k===from?[230,0,0]:[0,250,150],3*((2*y+e)*640+x));
        reject(id+': false signal '+k+' eye '+e,()=>signal({...a,b:{...a.b,live:rgb}}));
      }
      eq(signal(a),good);
    }
    for(const key of ['noEdge','noDoor']){
      const a=at(short),good=hinge(a),s=structuredClone(a.s);
      s[key][12]+=.001;
      reject(id+': '+key+' moved by 1 mm',()=>hinge({...a,s}));
      eq(hinge(a),good);
    }
    if(!late){
      for(const k of pass){
        const a=at(k),good=aperture(a);
        reject(id+': lining unchanged '+k,()=>aperture({...a,b:{...a.b,through:a.b.live}}));
        eq(aperture(a),good);
      }
    }
    eq(hash(v),sig);
  }
  for(const [name,make] of [
    ['different click',row(17914,r=>{r.controls.left.buttons[3]=0;})],
    ['different turn',row(17943,r=>{r.controls.right.axes[2]=0;})],
    ['different route',row(18010,r=>{r.game.x+=.01;})],
    ['different patrol before hunt',rule(17895,b=>{b.witness.cast[1].at[0]+=.1;})]
  ]){
    const v=make(result.tablet.v);
    reject(name,()=>paired({...result,tablet:{v}}));
  }
  eq(paired(result),pair);
  eq(labels.length,2*(4+5+16+14+2+3+3+14+4+2)+1+pass.length+4);
  return labels;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...extra]=process.argv.slice(2);eq(extra,[]);
  const base=await control(prior),archive=await open(dir,base),list=await challenge(archive,base);
  console.log('Refused',list.length,'corruptions',hash(list),JSON.stringify(list));
}
