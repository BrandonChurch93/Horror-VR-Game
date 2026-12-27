// R778. Only the explicitly constructed trial game imports the isolated
// body. The stock control, its exports and every file on disk stay intact.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {hash,sha,hz} from './listener-walk.mjs';
import {lab} from './matins-room.mjs';
import {build,resolve} from './soffit-sweep.mjs';
const eq=assert.deepStrictEqual;

export function source(path,pin){
  const url=new URL(path,import.meta.url),text=readFileSync(url,'utf8');
  eq(sha(text),pin,path);url.search='lintel';
  return {url:url.href,text};
}
export async function load({url,text}){
  const hook='let data;export function initialize(d){data=d}export function load(u,c,next){return u===data.url?{format:"module",shortCircuit:true,source:data.text}:next(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url,text}});
  return import(url);
}
export async function room(){
  const stock=await lab(),shape=build(stock.pool);
  const body=source('../../src/game/body.js','3b1e6bb3b762dc0fa6396cd193b7d53cda486a63f23d6e732c9a62f2546e8fea');
  const game=source('../../src/game/game.js','4024d1b3245f5c84e761f9eba6fe801cc71dc51f328f933db5d0d69521275488');
  const controls=source('clink-check.mjs','8f7f6c94afb61abb89041f72326a251b3dc3a437edb14b811d1aba7837cd7d8b');
  // Reuse R777's independent checks of every footstep, door pull,
  // actual title report, end animation, new trigger and second start.
  const checks=await load({...controls,text:controls.text+'\nexport {footwork,outcome,caught};'});
  const start='      if (blocked(nx, nz))',end='      p.y += p.vy * BODY_DT;';
  const i=body.text.indexOf(start),j=body.text.indexOf(end,i)+end.length;
  assert(i>body.text.indexOf('function advanceFlying()')&&j>i&&j<body.text.indexOf('function step(i, night)'));
  eq(body.text.indexOf(start,i+1),-1);
  const original=body.text.slice(i,j);
  const patched=body.text.slice(0,i)+[
    '      if (makers[p.i].code === "N31" && !blocked(nx, nz) && ceramic(p,BODY_DT,s.steps)) {',
    '        // Response integrated to the end of this same body step.',
    '      } else {',original,'      }'
  ].join('\n')+body.text.slice(j)+'\nlet ceramic; export function bindRim(fn){ceramic=fn;}';
  const {bindRim}=await load({...body,text:patched});
  const replacement=game.text.replace("from './body.js'","from './body.js?lintel'");
  assert.notEqual(replacement,game.text);
  const {makeGame}=await load({...game,text:replacement});
  assert.notEqual(makeGame,stock.lib.makeGame);
  const trial={...stock,lib:{...stock.lib,makeGame}};
  let history;
  bindRim((p,dt,k)=>{
    eq([p.i,dt],[30,1/hz]);
    assert(history,'unrecorded trial');
    const event=resolve(shape,p,dt,k);
    history.stepped.push(k);
    if(!event)return false;
    history.events.push(event);
    [p.x,p.y,p.z]=event.end;
    [p.vx,p.vy,p.vz]=event.bounce;
    return true;
  });
  return {stock,trial,shape,checks,change:hash([patched,replacement]),
    reset(){return history={events:[],stepped:[]};}};
}
