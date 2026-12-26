// R741. Let the actual title, sticks, physical cap and patrols decide.
// node tools/lib/redial-play.mjs [edge rush walk beam early wait shallow stay locker]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {equipment,play as first} from './postern-play.mjs';
import {route,routes,from} from './redial-route.mjs';
export {equipment};

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(4);
const props=JSON.parse(read('data/props.json'));
export const extra=['recorder_restart','recorder_lamp'];
// Extend the earlier fixture's local GLB loader at its public boundary.
// All prop bodies share one index. Loading a second group would unbind
// the Workshop dial and the keypad already on the wall.
export function rack(api){
  return {...api,async loadProps(index,root,...args){
    const records=Object.fromEntries(extra.map(k=>[k,props[k]])),files=new Map();
    for(const [key,m] of Object.entries(records)){
      assert(!Object.hasOwn(index,key));eq(m.place.map(p=>p.code),['J11']);
      const b=read('public/'+m.file);eq([b.length,sha(b)],[m.bytes,m.sha256]);files.set(root+m.file,b);
    }
    const saved=globalThis.fetch;
    globalThis.fetch=req=>{
      const b=files.get(req.url);if(!b)return saved(req);
      files.delete(req.url);return Promise.resolve(new Response(b));
    };
    try{
      const assets=await api.loadProps({...index,...records},root,...args);
      eq(files.size,0);
      for(const key of extra)assert(api.propBody(key+'@J11')?.parent===assets.group);
      return assets;
    }finally{globalThis.fetch=saved;}
  }};
}
export function sample(game,api,s){
  const n=game.session.night,j=n.jobs.find(j=>j.code==='J11'),b=game.body.state;
  const panel=s.pieces.J11,part=panel.parts[0],tip=s.hand?.tip;
  const cap=api.propBody('recorder_restart@J11'),light=game.things.tellLight().tells.find(t=>t.code==='J11');
  return structuredClone({k:b.steps,t:n.t,tip,depth:part.fromRest,value:part.value,at:cap.position.toArray(),
    body:part.body,back:part.back,real:panel.real,drawn:panel.drawn,pressed:panel.pressed,use:panel.use,
    broken:panel.broken,worked:j.prog,fixed:j.fixedAt,blind:!!n.F.nocam,signal:light.set});
}
export async function play(lib,p){
  const api=rack(lib.api),press=[],jobs=[];
  const v=await first({...lib,api:{...api,makeFix(o){
    const {game}=o,fix=api.makeFix(o);
    game.onSounds((s,e,{night:n})=>{
      if(n.t<532.25)return;
      const j=n.jobs.find(x=>x.code==='J11');
      jobs.push([n.t,j.prog,j.fixedAt,!!n.F.nocam,!!n.hideOpen[21],!!n.C[0].lit]);
    });
    return {...fix,frame(opts){
      fix.frame(opts);
      if(game.phase==='night'&&game.body.state.steps>=from)press.push(sample(game,api,fix.state()));
    }};
  }}},p);
  return {...v,press,jobs};
}
export function summary(v){
  const {p,steps,beats,frames,uses,changes,report}=v,events=beats.filter(q=>q.step>=from&&q.events.length);
  const last=beats.at(-1);
  console.log('Route',p.path,p.commands,steps.length,v.end,report?.caughtBy,last.t,last.guard.map(round),
    JSON.stringify(last.jobs),JSON.stringify(v.jobs.at(-1)));
  console.log('Motion',JSON.stringify([uses.slice(5),changes.slice(10)]),
    'events',JSON.stringify(events.map(x=>[x.t,x.events.map(e=>[e.type,e.who??e.hide??e.job])])));
  for(const a of frames)if(a.ph!=='night'||/^redial-(grip-out|hold-short|push-away|outside-box|by-cannon|armour-arch|face-east|look-north|end-desk|short-j11|work-j11-32|check-court|check-next|at-locker|look-out|six)$/.test(a.label))
    console.log(a.label,a.k,a.t,round(a.x),round(a.z),a.pace,a.phase,a.cur?.d,a.prompt,a.words?.lines);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const lib=await equipment(),args=process.argv.slice(2);
  for(const path of args.length?args:Object.keys(routes))summary(await play(lib,route(path)));
}
