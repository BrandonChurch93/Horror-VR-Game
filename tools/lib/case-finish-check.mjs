// R504. Separate the time earned, motion of the model, controller travel,
// hardware signals, instructions and tablet. No frame can award work.
// node tools/lib/case-finish-check.mjs early|full RECORDING
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {clockText} from '../../src/game/session.js';
import {hz,per,rules,map,hash} from './listener-walk.mjs';
import {atDoor,onKey,lock} from './egress-case.mjs';
import {pick} from './egress-read.mjs';
import {turn} from './case-key-route.mjs';
import {modes,fifth,endTurn,retake,still,finish} from './case-finish-route.mjs';
import {inspect} from './case-finish-read.mjs';

const eq=assert.deepEqual,job=map.jobs.find(j=>j.code==='J7');
const near=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-5,x+' vs '+y);
const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const ready=turn-7*per,half=job.secs/2,green='#30d060',off='#200000';
const label='Open case ('+job.place+')',none='Nothing broken right now.';
const camera='Camera 1 of '+map.cams.length+': Lobby';
eq([job.room,job.secs,hz,per,rules.dt,ready],['antiq',3,60,15,.25,6930]);
export const keyWords='Turn the key until the light is green';
export function charge(v){
  assert(modes.includes(v.mode));
  const final=v.mode==='early'?finish:endTurn,done=(final-1)/hz;
  const paid=v.beats.filter(b=>b.input.fix!==-1);
  const when=t=>v.beats.flatMap(b=>b.events.filter(e=>e.type===t).map(e=>[b.witness.t,e.job]));
  eq(when('break'),[[35.75,'J7']]);eq(when('fixed'),[[done,'J7']]);
  eq(v.beats.flatMap(b=>b.sounds.filter(s=>s.what==='fault fixed').map(s=>[b.witness.t,s.job])),when('fixed'));
  const times=[115.75,116,116.25,116.5,116.75,117,117.5,117.75,118,118.25,118.5,done];
  eq(paid.map(b=>b.witness.t),times);
  for(const b of paid)eq([b.input.fix,b.input.pace,b.input.flash,b.input.tablet],[0,'still',true,false]);
  const trace=[];let n=0,appeared=false;
  for(const b of v.beats){
    const time=b.witness.t;
    appeared||=time===35.75;
    if(b.input.fix===0)trace.push([b.step+1,time,++n*rules.dt]);
    eq(b.caseWork,appeared?[[n*rules.dt,time>=done?done:-1]]:[],'live count '+time);
  }
  eq(trace.at(-1),[final,done,job.secs]);
  for(const r of v.log.slice(3)){
    const k=r.game.steps,worked=paid.filter(b=>b.step<k).length*rules.dt;
    if(r.t<35.75)eq(r.faults,[]);
    else{
      eq(r.faults.length,1);
      const [f]=r.faults;
      eq([f.code,f.room,f.brokeAt,f.worked,f.secs,f.fixedAt],
        [job.code,job.room,35.75,worked,job.secs,k>=final?done:-1],'displayed count '+k);
    }
  }
  return {times,trace,final,done};
}
export function tablet(v){
  let up=false;
  const toggles=[],sheets=[];
  for(const r of v.log.slice(3)){
    const k=r.game.steps;
    if(k<ready)continue;
    if(r.controls.left.buttons[4]){up=!up;toggles.push(k);}
    eq(r.game.tablet,up,'tablet button '+k);
    if(!up){eq(r.words,null);continue;}
    eq([r.tablet,r.attached,r.eyes.length],[true,true,2]);
    const a=r.words,pending=k<=7203&&v.mode==='early';
    eq([a.camera,a.cameras,a.name,a.noPicture,a.clock],[1,map.cams.length,'Lobby',null,clockText(r.t,rules.night)]);
    eq(a.sheet,pending?'Broken: '+job.what+' ('+job.place+')':none);
    eq(a.jobs,pending?[{code:'J7',words:label,row:2}]:[]);
    eq(a.lines,[a.clock+'    '+camera,pending?'Broken: '+label:none]);
    if([7203,7398].includes(k)){
      eq([r.player.tablet,...r.eyes.map(e=>e.front&&e.worst<1)],[true,true,true]);
      sheets.push([k,r.t,a.lines[1],r.eyes.map(e=>e.worst)]);
    }
  }
  eq(toggles,[7173,7204,7368,7399]);eq(sheets.map(a=>a[0]),[7203,7398]);eq(up,false);
  return {toggles,sheets};
}
export function hardware(v,revised=false){
  const early=v.mode==='early',completion=early?finish:endTurn;
  const readouts=[],changes=[],hue=[],prompts=[],grips=[],place=pick(v,ready).game;
  const HL=rules.stage.tellLight.hand;
  assert(HL.codes.includes('J7')&&!rules.stage.tellLight.codes.includes('J7'));
  for(const r of v.log.slice(3)){
    const k=r.game.steps,done=k>=completion;
    const signal=r.signal,seen=r.t>=35.75;
    const expected=!seen?off:done?green:(r.t*2)%1<.5?'#ff2a1a':'#400000';
    for(const q of [signal.tell,signal.lens])eq([q.code,q.colour,q.set],[job.code,expected,expected],'mesh '+k);
    if(k<ready)continue;
    const w=r.faults[0].worked,j=r.job,[door,key]=j.parts,part=done?-1:w<half?0:1;
    const first=k>ready&&k<=turn-per;
    const second=k>turn&&k<(early?fifth+1:endTurn);
    const third=early&&k>retake&&k<finish;
    eq([r.player.room,r.game.phase,r.game.hidden,r.game.pace,r.game.holding,r.game.x,r.game.z],
      [job.room,'free',-1,'still',-1,place.x,place.z]);
    eq([j.real,j.adopted,j.told,j.drawn,j.broken,j.turn],[true,true,true,false,!done,part]);
    eq([door.kind,key.kind,door.body,key.body,door.held,key.held],['handle','knob','case_door@J7','case_key@J7',first,second||third]);
    eq([door.takes,door.lets,key.takes,key.lets],[Number(k>ready),Number(k>turn-per),
      Number(k>turn)+Number(early&&k>retake),Number(k>=(early?fifth+1:endTurn))+Number(early&&k>=finish)]);
    near(j.target,w/job.secs);near(key.value,key.local*90);near(door.value,-50+door.local*50);
    near(gap(key.at,lock),0);near(gap(door.handle,atDoor(door.local)),0);
    eq(signal.grips.length,2);
    for(const [i,g] of signal.grips.entries()){
      const a=j.parts[i];eq([g.code,g.body,g.inTurn],['J7',a.body,part===i]);
      near(g.value,a.value);near(g.progress,a.local);near(gap(g.at,i?key.at:door.handle),0);
    }
    const [light,hand,position,power]=signal.light;
    // This is a local light by the active hand, not the completion lens.
    // A still hand can be closed on a live part with this light off.
    eq(light,!done&&r.player.fixing===job.code?job.code:null,'working light '+k);
    if(light===null)eq([hand,position,power],[null,[0,-50,0],0]);
    else{
      assert(!done&&part>=0);eq([light,hand,power],[job.code,j.parts[part].body,HL.candela]);
      assert(Math.abs(gap(position,signal.grips[part].at)-HL.out)<.0001);
    }
    if(hue.at(-1)?.[1]!==hand)hue.push([k,hand]);
    if(changes.at(-1)?.[1]!==expected)changes.push([k,expected]);
    eq([r.gloves,r.fit.leftShown,r.fit.rightShown],['gloves',true,true]);
    const squeeze=!!r.controls.left.buttons[1];
    eq(squeeze,first||k>turn&&k<(early?fifth+1:endTurn)||k>retake&&k<finish);
    eq(r.fit.curls.left,[0,Number(squeeze)]);
    if(first||second||k>retake&&k<finish){
      const target=first?atDoor(k===ready+1?0:(k-ready)/(turn-ready-per)):onKey;
      near(gap(r.grip,target),0);
      eq([r.torch.on,r.game.torch,r.game.tablet],[true,true,false]);
      grips.push([k,...r.grip]);
    }
    if(second)near(key.turned,k===turn+1?0:-(k-turn));
    if(k>=fifth){
      near(key.value,Math.min(90,72+(k-fifth)*1.2));
      if(early&&k<=retake)near(key.turned,-76);
      if(!early&&k>=endTurn)near(key.turned,-90);
      if(third&&k<=still)eq([key.turned,j.use,r.intent.use],[0,false,false]);
      if(early&&k>=finish-1)near(key.turned,-14);
    }
    const words=revised&&w>=half?keyWords:job.fix;
    eq([r.game.prompt||null,r.lines.join(' | ')||null],[r.prompt,r.prompt],'body and board '+k);
    if(!done){
      eq(r.prompt,words+' ('+(job.secs-w).toFixed(1)+' s)','instruction '+k);
      eq([r.board.fits,...r.inside.map(e=>e.whole)],[true,true,true],'fit '+k);
      prompts.push([k,r.prompt]);
    }else eq(r.prompt,null,'instruction after completion '+k);
    if(v.shots.some(s=>s.step===k)){
      if(!done&&!r.game.tablet)assert(r.prompt,'no instruction '+k);
      readouts.push([k,r.t,w,key.value,key.held,key.turned,j.use,hand,expected,r.prompt]);
    }
  }
  eq(changes.find(a=>a[1]===green)?.[0],completion);
  eq(pick(v,fifth).faults[0].worked,2.75);
  eq(pick(v,endTurn).faults[0].worked,early?2.75:3);
  return {hue,changes,readouts,grips:hash(grips),shown:prompts.length,words:hash(prompts)};
}
export function verify(v,revised=false){
  return {mode:v.mode,charge:charge(v),tablet:tablet(v),signal:hardware(v,revised)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  const {v,info}=await inspect(mode,dir);
  console.log('Recording',JSON.stringify(info));console.log('Result',JSON.stringify(verify(v)));
}
