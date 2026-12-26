// R739. Riser's live body, game session and real reset key slides.
// Observe the fixed input schedule until its end or the first catch.
// node tools/lib/backtrack-play.mjs [sprint walk quiet]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {equipment,play as run} from './riser-play.mjs';
import {hash,per} from './listener-walk.mjs';
import {route,routes,keys,first} from './backtrack-route.mjs';

const eq=assert.deepStrictEqual,mm=x=>+x.toFixed(4);
export {equipment};
export function observe({api,makeGame},p,log){
  const watched={...api,makeFix(args){
    const {game}=args,fix=api.makeFix(args);
    return {...fix,frame(opts){
      fix.frame(opts);
      const k=game.body.state.steps;
      if(k<p.tail.stop||game.phase!=='night')return;
      const n=game.session.night,j=n.jobs.find(j=>j.code==='J6');
      const s=fix.state(),q=s.pieces.J6;
      const lights=game.things.group.children.filter(l=>l.isPointLight&&l.distance===24&&l.color.getHexString()==='e8f0ff');
      eq(lights.length,1);
      const caps=keys.map(id=>api.propBody(id+'@J6').position.toArray());
      const tell=game.things.tellLight().tells.find(t=>t.code==='J6');
      log.push(structuredClone({k,t:n.t,work:j.prog,fixed:j.fixedAt,strobe:!!n.F.strobe,
        lamp:lights[0].intensity,signal:tell.set,q,tip:s.hand?.tip,caps}));
    }};
  }};
  return {api:watched,makeGame};
}
export async function play(lib,p){
  const panel=[],v=await run(observe(lib,p,panel),p);
  eq([hash(v.steps.slice(0,first)),hash(v.beats.slice(0,Math.ceil(first/per)))],
    ['e40bdcd17d1dd8b7ff2a2437e96fc7224b6c08cbb79d55e02a90e94ab943aba2',
     '41b226d51faa17caa1d270b6c5db572ff22eabadbbf91cec19ea7a9ddf708fb9']);
  return {...v,panel};
}
export function print(v){
  const {p,steps,beats,frames,panel}=v,b=beats.at(-1);
  console.log(p.path,p.rows.length,p.commands,steps.length,b.t,v.end,v.report?.caughtBy,b.jobs);
  const list=beats.filter(t=>t.step>=first),where=n=>[n.t,n.guard.map(mm),n.actors.map(a=>[a.id,a.mode,mm(a.direct),a.heard])];
  const changes=list.filter((x,i)=>!i||x.events.length||x.actors.some((a,j)=>a.mode!==list[i-1].actors[j].mode));
  console.log('patrol',JSON.stringify(changes.map(r=>[...where(r),r.events.map(e=>e.type)])));
  console.log('nearest',JSON.stringify([0,1,2].map(j=>where(list.reduce((a,b)=>a.actors[j].direct<b.actors[j].direct?a:b)))));
  for(const f of frames)if(f.ph!=='night'||/^(riser-end|back-(west|north-door|cross-door|horse|cannon|align|stop|at-keys|touch-reset_key_1|lift-reset_key_enter|read-2|end))$/.test(f.label)){
    console.log(f.label,f.k,f.t,...[f.x,f.z,f.look*180/Math.PI].map(mm),f.pace,f.prompt,f.words?.sheet);
  }
  console.log('last',JSON.stringify(where(b)),'panel observations',panel.length,'correct motion',panel.at(-1)?.work);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const lib=await equipment(),args=process.argv.slice(2);
  for(const name of args.length?args:Object.keys(routes))print(await play(lib,route(name)));
}
