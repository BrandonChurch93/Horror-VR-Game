// QA 1 / QA 17 evidence. A separate *loss* route: take shelter before a
// creature wakes, inspect the tablet and let the ordinary night run out.
// Not another attempt at the first repair, not a person playing.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync,realpathSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

export const game = '8ecbec4b6e2a602e7b6b7004517f0bd011d29b61';
export const tree = '3aa3576d63b7b85a195005d554a0fd75bded0d73';
export const js = '9ea3fde9a5f0eab9fcae31549ddb1899a27aa925804a6592d36c22c253ac0232';
export const query = {mode:'live',tier:'desktop',seed:1};
export const sha = b => createHash('sha256').update(b).digest('hex');
export const digest = x => sha(JSON.stringify(x));
export const size = {width:1280,height:720}, small = {width:320,height:180};
export const atBody = rule => rule ? (rule-1)*15+1 : 0;

// Sample first, then send the events on that row. The stops are numbered
// by the night, not the browser. No change to the rules between stops.
const key = code => [['keydown',code],['keyup',code]];
export const stops = [
  [0,'enter'], [2,'desk',true,key('Tab')], [8,'outside',true,key('Tab')],
  [12,'turn',false,[['mousemove',[-269,86]]]],
  [14,'lockers',true,[['keydown','KeyZ'],['keydown','KeyW']]],
  [21,'reach',false,[['keyup','KeyW'],['keyup','KeyZ']]],
  [22,'offer',true,key('KeyE')], [26,'entry',true], [32,'slit',true,key('Tab')],
  [38,'inside',true,key('Tab')], [42,'quiet'],
  [241,'half-past',false,key('Digit8')], [247,'first',true,key('Tab')],
  [1201,'two-thirty',false,key('Digit2')], [1207,'second',true,key('Tab')],
  [2161,'four-thirty',false,key('Digit1')], [2167,'third',true,key('Tab')],
  [2869,'last-look',false,key('Tab')], [2877,'last-list',true,key('Tab')],
  [2879,'before-six',true]
].map(([rule,name,photo=false,events=[]])=>({rule,name,photo,events,steps:atBody(rule)}));

export function checkout(dir) {
  const root=realpathSync(dir);
  const read=p=>readFileSync(join(root,p));
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  const asset=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  function clean(){
    assert.equal(git('rev-parse','HEAD'),game);
    assert.equal(git('rev-parse','HEAD^{tree}'),tree);
    assert.equal(git('status','--porcelain','--','src','data','public','config','tools',
      'package*.json','vite.config.js','index.html'),'');
    assert.equal(sha(read('dist/'+asset)),js);
  }
  clean();
  return {root,git,read,asset,clean,load:p=>import(pathToFileURL(join(root,p)).href)};
}

// Predict from ordinary input events on temporary Node event targets only.
// Chromium separately uses trusted events and the actual page's own parser.
export async function predict(site) {
  const {root,read,load}=site;
  const [{loadWorld},{createSim},{makeBody},{makeKeyboardMouse},{openSession},time]=await Promise.all([
    'tools/lib/world-node.mjs','src/sim/night.js','src/game/body.js','src/game/input.js',
    'src/game/session.js','src/core/time.js'].map(load));
  const rules=JSON.parse(read('config/rules.json')),map=JSON.parse(read('data/map.json'));
  assert.deepEqual([rules.night,rules.jobs.count,rules.jobs.mustFix,time.BODY_HZ,time.RULES_HZ,time.BODY_PER_RULE],
    [720,3,true,60,4,15]);
  const world=loadWorld(join(root,'data'),{losTable:false,keep:1500}),{nav,sight}=world;
  const body=makeBody({nav,sight,rules,map,free:new Uint8Array(read('data/free.u8'))});
  const target=body.hides.find(h=>h.code==='H22'), hooks={}, beats=[], points=[], changes=[];
  const canvas={requestPointerLock(){},addEventListener(){}};
  const trace=createHash('sha256');
  assert(!('document' in globalThis) && !('addEventListener' in globalThis));
  try {
    globalThis.addEventListener=(k,f)=>(hooks[k]??=[]).push(f);
    globalThis.document={pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
    const source=makeKeyboardMouse(canvas,{offer:()=>-1,hide:{spots:body.hides,
      turn:()=>rules.stage.hide.turn,lightOff:()=>rules.stage.hide.lightOff,seconds:()=>rules.player.hideEnter}});
    const gameSession=openSession({sim:createSim(world),nav,map,rules,source,body,seed:query.seed});
    const b=body.state,n=gameSession.night;
    assert.equal(n.hideOpen[target.i],1);
    const round=v=>Number(v.toFixed(7));
    const position=()=>[b.steps,round(b.x),round(b.z),round(b.yaw),round(b.pitch),b.phase,b.hidden,b.torch,b.tablet,b.cam];
    let walked=0,maximum=0;
    gameSession.onStep((audio,events)=>{
      beats.push({t:n.t,step:n.step,pose:position(),hidden:n.P.hidden,flash:n.P.flash,tablet:n.P.tablet,
        jobs:n.jobs.map(j=>[j.code,j.prog,j.fixedAt]),events,
        cues:audio.filter(a=>!['music','heartbeat','breath','creature','fault'].includes(a.what)),
        near:audio.find(a=>a.what==='music').near,
        actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node])});
    });
    const move=()=>{
      const x=b.x,z=b.z,was=b.phase;
      gameSession.step();
      const d=Math.hypot(x-b.x,z-b.z);
      if(was==='free' && b.phase==='free' && d>0) {
        assert(body.ok(b.x,b.z) && Math.abs(d-rules.player.sneak*time.BODY_DT)<1e-8);
        walked+=d;
      }
      maximum=Math.max(maximum,d);
      if(b.phase!==was) changes.push([b.steps,b.phase]);
      trace.update(JSON.stringify(position())+'\n');
    };
    for(const row of stops) {
      while(!gameSession.over && b.steps<row.steps) move();
      if(gameSession.over) break;
      assert.equal(n.step,row.rule);
      points.push({name:row.name,pose:position(),clock:gameSession.clock,prompt:b.prompt});
      for(const [type,code] of row.events) for(const receive of hooks[type]) {
        receive(type==='mousemove'?{movementX:code[0],movementY:code[1],buttons:0}:
          {code,repeat:false,preventDefault(){}});
      }
    }
    while(!gameSession.over && b.steps<rules.night*time.BODY_HZ) move();
    assert(gameSession.over);
    const state=gameSession.state();
    return {beats,points,final:state,head:{game,tree,js,query,stops:digest(stops),trace:trace.digest('hex'),
      rules:digest(beats),count:beats.length,steps:b.steps,walked:round(walked),maximum:round(maximum),
      changes,order:state.order,clock:state.clock,faults:state.faults,result:state.result}};
  } finally {
    delete globalThis.addEventListener;
    delete globalThis.document;
  }
}
