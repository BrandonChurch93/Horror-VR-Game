// R600 approach check, from the night builder's Dec 22 walk tapes.
// This is a body/session replay, not a WebXR test and not a view through
// the aperture. No teleport, creation of enemies or change to a rule.
// node tools/lib/court-pass-scout.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadWorld} from './world-node.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {blankIntent} from '../../src/game/input.js';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepEqual,json=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const map=json('data/map.json'),rules=json('config/rules.json');
const tapes={
 H14: [[1,1,0.0034271591647478945,0],[190,1,0,0],[24,0,0.05,0],[1,0,0.024024471568401488,0],[1,0,0,0],[1,0,0,1]],
 H13: [[2,1,-0.05,0],[1,1,-0.017631235690561686,0],[91,1,0,0],[1,1,-0.0004369963105841368,0],[183,1,0,0],[3,1,-0.05,0],[3,1,0.05,0],[1,1,0.02176725194073792,0],[3,1,0,0],[1,1,0.0002254395960494815,0],[1,1,0.0002246400398373538,0],[1,1,0.0002238432402106305,0],[1,1,0.00022304918851179242,0],[1,1,0.00022225787610286038,0],[1,1,0.00022146929436250853,0],[1,1,0.00022068343468695242,0],[1,1,0.00021990028849239174,0],[1,1,0.00021911984721190156,0],[1,1,0.00021834210229720874,0],[1,1,0.00021756704521869175,0],[1,1,0.00021679466746582499,0],[269,1,0,0],[22,0,-0.05,0],[5,1,-0.05,0],[1,1,-0.014914992053288915,0],[41,1,0,0],[3,1,0.05,0],[1,1,0.02849016391411896,0],[77,1,0,0],[20,0,0.05,0],[1,0,0.032967478984888825,0],[1,0,0,0],[1,0,0,1]]
};
const world=loadWorld('data',{losTable:false,keep:1500}),free=fs.readFileSync('data/free.u8');
const inputs=['src/game/body.js','src/game/session.js','src/game/input.js','src/sim/night.js','src/sim/paths.js',
 'tools/lib/world-node.mjs','data/free.u8','data/nav.json','data/sight.u8','data/map.json','config/rules.json']
 .map(p=>[p,sha(fs.readFileSync(p))]);
console.log('Scout inputs',JSON.stringify(inputs));
const mm=x=>Math.round(x*1000),f4=a=>+a.toFixed(4);
const all=[];
for(const [code,seed,until,marks] of [['H14',29,230,[174,179.75,180,186.25]],['H13',24,70,[57,58,63,66]],['H13',21,135,[123,125,131]]]){
  const sim=createSim(world);
  const body=makeBody({nav:world.nav,map,rules,sight:world.sight,free:new Uint8Array(free)});
  let intent=blankIntent();
  const ses=openSession({sim,nav:world.nav,map,rules,seed,body,source:{read:()=>intent}});
  const s=body.state,n=ses.night,S=n.C[0],H=body.hides.find(h=>h.code===code);
  const tape=tapes[code].flatMap(([k,f,turn,use])=>Array(k).fill({move:[0,f],turn:[turn,0],pace:f?'walk':'still',use:!!use}));
  const begin=[s.x,s.z,f4(s.yaw),n.t,S.id,n.hideOpen[H.i]];
  const trace=[];let k=0,use,hidden,last=n.posOf(S);
  while(n.t<until&&!ses.over){
    intent={...blankIntent(),...(tape[k]||{}),flashlight:false};ses.step();k++;
    if(k===tape.length)use=[k,s.phase,+s.x.toFixed(2),+s.z.toFixed(2),f4(s.yaw)];
    if(s.phase==='hidden'&&!hidden)hidden=[k,n.t,s.x,s.z];
    if(k%15)continue;
    const p=n.posOf(S),d=Math.hypot(p[0]-H.x,p[1]-H.z),v=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p;
    if(S.awake&&d<8)
      trace.push({k,t:n.t,mode:S.mode,p:p.map(mm),fromSpot:mm(d),moving:v>.05,fromEntry:body.clearLine(H.ex,H.ez,p[0],p[1])});
  }
  const pass=trace.filter(r=>r.moving),near=pass.reduce((a,b)=>!a||a.fromSpot>b.fromSpot?b:a,null);
  const out={code,seed,begin,tape:hash(tape),use,hidden,end:[k,n.t,s.phase,S.knowsHide,S.mode,ses.over],
    moving:pass.length,first:pass[0]??null,near,last:pass.at(-1)??null,marks:trace.filter(r=>marks.includes(r.t)),trace:hash(trace)};
  console.log('Approach',JSON.stringify(out));all.push(out);
  eq(use,code==='H14'?[218,'free',16.64,37.63,2.8316]:[742,'free',3.39,31.91,1.357]);
  eq(hidden,code==='H14'?[301,5,16.2,39]:[826,13.75,1.5,31.5]);
  eq([n.t,s.phase,S.knowsHide,S.mode,!!ses.over],[until,'hidden',-1,'patrol',false]);
  assert(near&&out.marks.length===marks.length);
}
console.log('Approaches verified',hash({inputs,all}));
