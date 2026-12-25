// R688. Same controller player, renderer, clock and Statue probes as
// H16. The extra readings are for the real wall panel, not a placed prop.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {record,driver,init} from './valve-glance-live.mjs';
import {statueRecording} from './diorama-live.mjs';
import {plans as h16} from './sill-live.mjs';
import {program as seal} from './sill-run.mjs';
import {route,order,contacts,isolate,prefix,ordinal,exposures} from './crossing-route.mjs';
import {hash,sha} from './listener-walk.mjs';
import {names} from './trolley-keys.mjs';
const eq=assert.deepStrictEqual;
export function schedule(mode){
  const tape=route(mode),{marks}=tape,caught=Object.hasOwn(contacts,mode);
  exposures(tape);
  const flags=record(tape,mode,marks,true,false,caught,{eye:640});
  const a=statueRecording(flags,tape,caught,[]);
  const caps=mode==='clear'?[6422,6451,6526,6601,6691,6706]:[];
  return sensorRecording(a,tape,caps);
}
// Shared by the continuation after the padlocked sentry box. The
// original controller program must remain byte-identical.
export function sensorRecording(a,tape,caps){
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once('wet:[...(n.F.water??[])],',`wet:[...(n.F.water??[])],
      sensor:{strobe:n.F.strobe,box:n.hideOpen[10],tent:n.hideOpen[11]},`);
  once('wheel:t.fix.pieces.J4,','keys:t.fix.pieces.J6,strobe:a.effects?.strobe,');
  once("rim:a.player?G.things().grips.filter(g=>g.code==='J4'):null,",
    "caps:a.player?G.things().grips.filter(g=>g.code==='J6'):null,");
  once("tell:a.player?G.things().tells?.find(q=>q.code==='J4'):null,",
    "tell:a.player?G.things().tellLight.tells.find(q=>q.code==='J6'):null,");
  once("check(!draw.drawn,'tablet was not asked for');","check(draw.drawn===r.tablet,'tablet draw');");
  once("if(draw.board)list.push('barePursuer');",`if(draw.board)list.push('barePursuer');
      if(draw.drawn)list.push('clearPursuer');
      if(${JSON.stringify(caps)}.includes(step))list.push('noKeys','noGloves');`);
  once('counter.begin(false);',`
          if(mode==='noKeys'){
            const keys=${JSON.stringify(names)}.map(name=>find(name+'@J6'));
            s.faces=keys.map(q=>q.matrixWorld.elements.slice());
            for(const cap of keys)mask(cap,undo);
          }
          if(mode==='noGloves'){
            const hands=new Set();
            for(const scene of window.__motionScenes)scene.traverse(m=>{
              if(m.name==='xr hand')hands.add(m);
            });
            check(hands.size===2,'both hands');
            for(const hand of hands)mask(hand,undo);
            s.hands=hands.size;
          }
          counter.begin(false);`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq([a.commands,hash(a.rows.slice(0,ordinal)),a.last],[tape.commands,prefix,tape.last]);
  return {...a,crossing:true,caps,code,program:sha(code)};
}
export function plans(){
  eq(sha(JSON.stringify(h16())+'\n'),seal);
  const cases={};
  isolate();
  for(const mode of order){
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=schedule(mode);
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:9,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [name,v] of Object.entries(doc.cases))
    console.log(name,v.packets,v.last,v.marks.length,v.commands,v.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
}
