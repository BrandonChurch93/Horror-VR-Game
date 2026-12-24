// R661. Continue the actual title-to-locker inputs. Cuts divide a held
// packet for pictures, not for steering. Neither a clock nor an actor
// in the observation code can feed a controller value back to the game.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {init,driver} from './valve-glance-live.mjs';
import {schedule as prior,plans as glass} from './glass-live.mjs';
import {sample} from './relay-route.mjs';
import {witness} from './relay-office-live.mjs';
import {route,prefix} from './portico-route.mjs';
const eq=assert.deepStrictEqual;
export const controls=['probe','short','locker'];
export const routes={
  miss:{miss:true}, dash:{pace:'run'}, quiet:{pace:'sneak'},
  early:{pace:'sneak',wait:4440}, secure:{pace:'sneak',wait:4680}
};
export const order=[...controls,...Object.keys(routes)];
const before=[26835,32161,32221,32282];
const hand=[32312,32313,32337,32343,32344,32347,32355,32356,32386,32401,32431,32503];
const after={
  miss:hand,
  dash:[...hand,32533,32563,32564,32641,32659,32689,32719,32746,32776,32790,32791],
  quiet:[...hand,32533,32563,32947,32977,33007,33403,33433,33463,33919,34435,34531,
    34606,34636,34651,34665,34666],
  early:[36784,36841,37873,37903,38359,38875,38971,39391,39436,39451,39465,39466],
  secure:[36375,36962,36993,37023,37024,37036,37081,37183,37243,37627,37687,38083,
    38113,38143,38599,39115,39211,39480,39676,39763,39793,39823,40279,40316,40346,
    40766,40773,40774,40804,40831,40876,40920,40935,40936,40981,41024,41025,41026,
    41056,41057,41073,41103,41149]
};
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  if(controls.includes(mode))return prior(mode,options);
  const base=route(routes[mode]),points=[...before,...after[mode]];
  const cuts=after[mode].filter(k=>!base.timeline.some(t=>t.k===k));
  const p=sample(base,cuts),marks=options.marks??points;
  const caught=['dash','quiet','early'].includes(mode);
  eq(marks.at(-1),points.at(-1));
  assert(marks.every(k=>points.includes(k)));
  const a=witness(p,mode,marks,caught,options);
  eq([hash(a.rows.slice(0,937)),a.timeline[936].k,a.watchCase,a.chase],[prefix,32282,true,false]);
  const enemy=['miss','quiet'].includes(mode)?0:2;
  return cabinet(a,enemy);
}
// R674: reuse the identical readback order. Only the observer's times
// and actor selection change. No changes to the earlier visit programs.
export function cabinet(a,enemy,hasp=null){
  const [alert,cut,first,last]=hasp??[31021,32282,40766,41057];
  const initial=hasp?2:0;
  assert([alert,cut,first,last].every(Number.isSafeInteger)&&first<=last);
  assert([0,2].includes(enemy));
  let code=a.code;
  function once(old,next){eq(code.split(old).length,2,old);code=code.replace(old,()=>next);}
  once('recorder:b.steps>=9436?',`cabinet:b.steps>=${alert}?t.fix.pieces.J7:null,
      lampCase:b.steps>=${alert}?G.things().tellLight.tells.find(j=>j.code==='J7'):null,
      recorder:b.steps>=9436?`);
  // The live readback always precedes every mask. During patrol watch the
  // Statue. Later measure the actual pursuer, even when it is behind us.
  once('head:rail?null:X.headIn(2,eye,eye)?.map(ranges)??null,',
       `actor:step<=${cut}?${initial}:${enemy},
      head:!draw.drawn?X.headIn(step<=${cut}?${initial}:${enemy},eye,eye).map(ranges):null,`);
  once("if(t.phase==='night'){\n      const list=['held'];",
       "if(t.phase==='night'||t.phase==='caught'){\n      const list=['held'];");
  once("list.push('again');",`
      if(!draw.drawn)list.push('pursuer');
      if(step>=${first}&&step<=${last}){
        list.push('door','key');
        if(draw.board)list.push('bareDoor','bareKey');
      }
      list.push('again');`);
  once('counter.begin(false);',`
          if(mode==='pursuer'){
            const count=X.leaveOut(s.actor,true);
            undo.push(()=>check(X.leaveOut(s.actor,false)===count,'restore pursuer'));
            check(count>0,'missing pursuer');
          }
          if(/door$/i.test(mode))mask(find('case_door@J7'),undo);
          if(/key$/i.test(mode))mask(find('case_key@J7'),undo);
          counter.begin(false);`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  return {...a,portico:true,hasp,enemy,code,program:sha(code)};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const cases={},old=glass();
  eq(sha(JSON.stringify(old)+'\n'),'d5369e93e28c466177b99e8e66f1ae359720112299dae059562389e0c8a19074');
  for(const m of order){
    const p=managed(m),{query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=p;
    eq([query,eye,commands,program],[old.cases.probe.query,640,hash(rows),sha(code)]);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
    if(controls.includes(m))eq(cases[m],old.cases[m]);
    else eq(rows.slice(0,937),prior('locker').rows);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),cases=Object.entries(doc.cases);
  for(const [m,p] of cases)console.log(m,p.packets,p.last,p.marks.length,p.caught,p.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),cases.length,cases.reduce((n,[,p])=>n+p.marks.length,0));
}
