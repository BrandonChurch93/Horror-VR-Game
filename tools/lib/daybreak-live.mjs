// R662. Sole inputs: the same physical controller stream through the
// repaired case, then a prewritten choice. No callback can steer a hand.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {init,driver} from './valve-glance-live.mjs';
import {managed as old,schedule as control} from './portico-live.mjs';
import {witness} from './relay-office-live.mjs';
import {route,choices,split,packets,dawn} from './daybreak-route.mjs';
import {hash,sha,hz,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
export const order=['probe',...choices];
const {turn,face,black}=rules.stage.catch,{doors,words}=rules.stage.dawn;
export const endAge={caught:Math.round((turn+face+black)*hz),dawn:(doors+words)*hz};
eq([endAge.caught,endAge.dawn,XR.words.startAfter*hz,(turn+face)*hz],[180,390,60,84]);
const common=[41073,41103,split],pivot=[41179,41209,41239,41269,41299];
const stride=(a,b)=>Array.from({length:1+(b-a)/15},(_,i)=>a+15*i);
const statue=[41551,41701,41851,41941,...stride(41971,42076),42090,42091];
const south=[...common,...pivot.slice(0,3),41359,41491,41551,41581,41611,41695,41755,41965,42145,42241,42325];
const points={
  hold:[...common,...statue],
  look:[...common,...pivot,...statue],
  run:[...common,...pivot,41300,41311,41356,41405,41420,41435,41446,41455,41461,41467,41475,41476],
  sneak:[...common,...pivot,41449,41599,41659,41686,41701,41716,41731,41746,41761,41775,41776],
  tomb:[...common,...pivot,41449,41479,41509,41584,41653,41698,41761,41806,41815,41866,41911,41925,41926],
  near:[...south,42355,42385,42529,42601,42721,42811,...stride(42826,42946),42960,42961],
  bull:[...south,42355,42385,42469,42499,42529,42601,42721,42841,42961,43081,43126,43185,dawn]
};
// Tail ages are relative to the actual interruption, not the next animation
// frame. The player releases both sticks, waits on the title, then pulls
// the left trigger on a new display and lets it go. No reset call.
function tail(phase,short){
  const at=endAge[phase];
  const ages=phase==='caught'?
    (short?[22,72,85,145,179,180]:[1,6,12,22,27,42,72,84,85,145,179,180]):
    [60,90,120,180,210,240,300,360,389,390];
  eq(ages.at(-1),at);
  ages.push(at+hz,at+hz+15);
  assert(ages.every((v,i)=>v>(ages[i-1]??0)&&v-(ages[i-1]??0)<=hz));
  ages.splice(-1,0,at+hz); // start at input read, before any body step
  return ages;
}
export function schedule(mode,options={}){
  if(mode==='probe')return control(mode,options);
  assert(choices.includes(mode));
  const all=points[mode],last=all.at(-1),marks=options.marks??all;
  assert(marks.every(x=>all.includes(x)));eq(marks.at(-1),last);
  const p=route(mode,all.filter(k=>k>split));
  return ending(p,mode,marks,options);
}
// R664 supplies a different set of controller samples on the same
// timeline, never an instruction to the game or to the pursuing actor.
export function ending(p,mode,marks,options){
  return endingAt(p,mode,marks,options,points[mode].at(-1));
}
// Reuse the actual catch, report and next trigger for a separately
// specified route. The seven R662 endpoints remain mandatory above.
export function endingAt(p,mode,marks,options,last){
  assert(Number.isInteger(last)&&last>split&&last<=dawn);
  return recordEnding(p,mode,marks,options,last,old('secure').rows,mode==='run'?2:0);
}
// R675 has a different seed and a shorter post-repair night. Pin the
// exact title-to-case inputs, not just the last position of the guard.
// The previous endingAt entry still requires R661 in full.
export function recordEnding(p,mode,marks,options,last,prior,enemy){
  const seed=p.query.seed;
  if(seed===7){
    // R722. Only the complete quiet case visit and the measured ends
    // of the three sarcophagus approaches may use this observer.
    const ends={run:[38461,2],sneak:[39046,0],beam:[dawn,0]};
    assert(Object.hasOwn(ends,mode));
    eq([p.mode,p.cover,p.next,p.third,p.fourth,p.seed,prior.length,hash(prior),p.timeline[957].k],
       [mode,'H2','H6','H17',undefined,7,958,'7b344ea7f463a368c0a6ca030af67c06d59b57080c11cc4951e271fc26d074eb',38089]);
    eq([last,enemy],ends[mode]);
  }else if(seed===12){
    eq([p.fourth,prior.length,hash(prior),p.timeline[1228].k],
      ['H17',1229,'9d04de0a30ee9696ef2da4aed756682f0c81ce80b983b6bf02c89e72d9d90a43',36259]);
    assert(Number.isSafeInteger(last)&&last>36259&&last<=dawn);
  }else if(seed===9){
    // Only the complete, level-gaze R695 input through release of J8.
    eq(p.fifth,undefined);
    eq([p.fourth,prior.length,hash(prior),p.timeline[949].k],
      ['H19',950,'15b74721d806b896c7c1cfa4ee9aa192ac0e6e4bea2b66c3f7d2f9f03f9a8ed0',31712]);
    eq([mode,last,enemy],mode==='run'?['run',32056,2]:['sneak',dawn,0]);
  }else eq([seed,prior.length],[1180,packets]);
  return withReport(p,mode,marks,options,last,prior,enemy);
}
// R702. A different entry point, only for the full title-to-curtain
// recording followed by one of the three measured runs back to the Lobby.
export function homeReport(p,mode,marks,prior){
  const ends={dark:39136,lit:39241,locker:dawn,latched:39541,rush:43156,beat:dawn};
  assert(Object.hasOwn(ends,mode));
  const escape=mode==='rush'||mode==='beat';
  if(escape)eq([p.mode,p.locker,p.exit,p.free,p.arrival,p.caught,p.timeline.at(-2).k],
    mode==='rush'?['rush',true,42811,42856,43021,true,43155]:['beat',true,42826,42871,43036,false,43185]);
  if(mode==='latched')eq([p.mode,p.arrived,p.locker,p.caught,p.timeline.at(-2).k],
    ['latched',39352,true,true,39540]);
  eq([p.query.seed,p.seed,p.fourth,p.fifth,p.last,p.timeline[1145].k,prior.length,hash(prior)],
    [9,9,'H19','H22',ends[mode],38626,1146,'441e7f3a8e2292cdf4fa455874771ed10299faaaf99dc328084d18a6b275e3f0']);
  return withReport(p,mode,marks,{eye:640},ends[mode],prior,escape?2:0);
}
// R708. This is not the complete H22 route: the last window grip
// opens five steps early, and the guard stays behind the curtain.
// Pin the whole tape, including every stationary step after entry.
export function curtainReport(p,marks){
  eq([p.mode,p.query.seed,p.seed,p.fourth,p.fifth,p.last,p.caught,p.rows.length,p.timeline.length],
    ['hold',9,9,'H19',undefined,dawn,false,1188,1188]);
  eq([p.timeline[947].k,p.timeline[1017].k,p.timeline.at(-2).k,p.timeline.at(-1).k],
    [31681,33081,dawn-1,dawn]);
  eq(p.rows.slice(946,949).map(r=>r.left.buttons[1]),[1,0,0]);
  eq(hash(p.rows),'205ddf4d56aa744daeb1b472b3e30ebe28f61fef1b3fbd377b6f1c1faca436f2');
  eq(marks,[31676,31681,31712,33081,dawn-1,dawn]);
  return withReport(p,p.mode,marks,{eye:640},dawn,p.rows,0);
}
function withReport(p,mode,marks,options,last,prior,enemy){
  const seed=p.query.seed;
  assert([0,1,2].includes(enemy));
  eq(marks.at(-1),last);
  // witness adds the installed recorder, camera and remedy observations.
  // The ending is recorded below instead of truncating on contact.
  const a=witness(p,mode,marks,false,options),{rows}=a;
  eq(a.last,last);eq(rows.slice(0,prior.length),prior);
  const phase=last===dawn?'dawn':'caught',caught=phase==='caught';
  const ages=tail(phase,!!options.marks),at=endAge[phase];
  if(mode==='latched'){
    eq([seed,enemy,last,caught,ages[3]],[9,0,39541,true,22]);
    ages.splice(3,0,17,18); // either side of the ordinary XR fade
  }
  // R667 needs individual displays before the existing +22 observation.
  // This affects only the stopped night. Keep all previous programs intact.
  if(options.entrySteps===true){
    eq([p.watchShrine,caught,ages[0]],[true,true,22]);
    assert(mode==='early'||mode==='miss');
    ages.unshift(...Array.from({length:21},(_,i)=>i+1));
  }
  const extra=ages.map((age,i)=>{
    const row=structuredClone(rows.at(-1));
    row.n=age-(ages[i-1]??0);
    for(const h of ['left','right']){
      row[h].axes.splice(2,2,0,0);
      row[h].buttons.fill(0);
    }
    if(i===ages.length-2)row.left.buttons[0]=1;
    return row;
  });
  let code=a.code;
  function once(from,to){eq(code.split(from).length,2,from);code=code.replace(from,()=>to);}
  once('"after":[]','"after":'+JSON.stringify(extra));
  once('const live=liveAt.has(i);','const live=i===null||liveAt.has(i);');
  once('log.push(r);',`if(i===null)r.i=log.length;
    Object.assign(r,{night:a.night,seed:a.seed,closing:screen.words,summaryLine:screen.last,isTitle:screen.title,
      screen:t.words.screen,started:t.counts.started,titleSteps:t.counts.titleSteps,
      links:t.phase==='dawn'||i===null||b.steps===43185?G.boxes()[0][0].slice(-160):null});
    log.push(r);`);
  once('r.clock-interruption.clock+interruption.catch.steps','r.clock-interruption.clock');
  once('let first=null,stop=null,', 'const nextBeats=[];let first=null,stop=null,');
  once('beats.push(structuredClone(', '(interruption?nextBeats:beats).push(structuredClone(');
  once('shots.push(await inspect(r,t,b.steps,f,p,draw));',`
      const shot=await inspect(r,t,b.steps,f,p,draw);
      if(!active)shot.age=r.clock-interruption.clock;
      shots.push(shot);`);
  const begin=code.indexOf("      check(interruption.phase==='caught'"),end=code.indexOf('\n    }\n  }catch(e)',begin);
  assert(begin>0&&end>begin);
  code=code.slice(0,begin)+`      check(interruption.phase==='${phase}'&&interruption.step===${last},'unexpected ending');
      for(const row of after){apply(row);await frame(row.n,null);}
      check(t.phase==='night'&&G.night().night===2&&G.night().seed===${seed+1},'no fresh start');`+code.slice(end);
  once('return {device:H.name,before,first,log,beats,shots,','return {device:H.name,before,first,log,beats,nextBeats,shots,');
  // Observe the actor ONLY on Night 1 before black. The first pass is
  // always the actual player frame. Mask one entity between two identical
  // stopped drawings. Neither diagnostic is ever used as a player view.
  once('head:rail?null:X.headIn(2,eye,eye)?.map(ranges)??null,',
    `actor:${enemy},head:r.night===1&&!draw.drawn&&(r.phase==='night'||r.phase==='caught'&&!r.caught.black)?
        X.headIn(${enemy},eye,eye).map(ranges):null,`);
  once("if(t.phase==='night'){\n      const list=['held'];",
    "if(r.night===1&&(t.phase==='night'||t.phase==='caught'&&!r.caught.black)){\n      const list=['held'];");
  once("list.push('again');","if(s.head)list.push('pursuer');list.push('again');");
  once('counter.begin(false);',`if(mode==='pursuer'){
            const count=X.leaveOut(s.actor,true);
            undo.push(()=>check(X.leaveOut(s.actor,false)===count,'restore pursuer'));
            check(count>0,'missing pursuer');
          }
          counter.begin(false);`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  const tailMarks=ages.map((k,i)=>i>=ages.length-2?k-at-hz:last);
  return {...a,daybreak:true,marks:[...marks,...tailMarks],phase,caught,enemy,code,ages,extra,
    program:sha(code),commands:hash([...rows,...extra])};
}
export const managed=mode=>schedule(mode,{letters:true,eye:640});
export function plans(){
  const cases={};
  for(const m of order){
    const p=managed(m),{query,eye,commands,code,program,marks,rows,last,caught,extra=[]}=p;
    eq([query,eye,commands,program],[old('probe').query,640,hash([...rows,...extra]),sha(code)]);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
    if(m!=='probe'){
      const keys=marks.map((k,i)=>k+(p.ages[i-marks.length+extra.length]??0));
      eq(new Set(keys).size,keys.length);
      eq(p.timeline.at(-1).k,last);
    }
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),all=Object.values(doc.cases);
  for(const [m,p] of Object.entries(doc.cases))console.log(m,p.last,p.packets,p.marks.length,p.caught,p.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),all.length,all.reduce((n,p)=>n+p.marks.length,0));
}
