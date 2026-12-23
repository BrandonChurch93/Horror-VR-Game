// R626. Continue the verified, five-second wait from an independent
// fresh title. Original stereo pictures only, no redraw or removal.
// node tools/lib/after-cover-morning.mjs plan
// node tools/lib/after-cover-morning.mjs record out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {button} from './trolley-return.mjs';
import {faces} from './trolley-keys.mjs';
import {dawn,from} from './after-cover-dawn.mjs';
import {afterDawn} from './vigil-xr-route.mjs';
import {build,game,manifest,schedule} from './after-cover-live.mjs';
import {compose,readPinned,recordPinned} from './between-live.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify,pin={game,manifest};
export const command='40805e0006286df9d783b8f878e43e9dfb9d445a1ed0ad9773427fe77adc3de5';
export const end=43186;
export const installed=()=>dawn({faces,button:button.face,buttonLooks:button.out});
export function morning(){
  const held=schedule('held'),route=installed(),L=route.labels;
  eq([route.commands,route.rows.length,route.opts.until,held.rows.length,held.timeline.at(-1).k],
    [command,1022,43214,537,from]);
  // Retain every packet boundary from the four-way comparison up
  // to and including the final check of the tablet. All further
  // photographs are on existing boundaries except the dawn step.
  const cut=markPackets(route,[...held.marks,end]);
  eq(cut.rows.slice(0,held.rows.length),held.rows);
  eq(cut.timeline.slice(0,held.rows.length),held.timeline);
  const marks=[L.inside,L.firstRead,L.takeOut,L.turned,L.reachLever,21172,L.secondRead,
    L.leftLever,L.westLeg6,L.westLeg8,L.westLeg10,L.westLeg13,L.keyNear0,
    L.keyIn0,L.keyIn1,L.keyIn2,L.keyIn3,L.keyHeld3,L.keyHandHome,L.leftPanel,
    L.eastLeg1,L.eastLeg3,L.eastLeg5,L.eastLeg7,L.facedRecorder,L.buttonNear0,
    L.buttonIn0,L.buttonHeld0,L.buttonHandHome,end];
  eq(marks,[...new Set(marks)].sort((a,b)=>a-b));
  const p=compose('morning',{...cut,original:command,contact:null,marks},null);
  const payload={...p.payload,after:afterDawn};
  let code=p.code;
  function swap(a,b){
    eq(code.indexOf(a),code.lastIndexOf(a));assert(code.includes(a),a.slice(0,60));
    code=code.replace(a,()=>b);
  }
  swap(j(p.payload),j(payload));
  swap('direct:c.eP,guardNode:n.P.node,',`direct:c.eP,guardNode:n.P.node,
    alarms:n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt,j.prog]),
    power:n.F.dark,sensor:n.F.strobe,`);
  swap('boardState:t.tablet,',`boardState:t.tablet,
    switches:{sensor:t.fix?.pieces?.J6,recorder:t.fix?.pieces?.J11,lever:t.fix?.pieces?.J1,
      hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>['J1','J6','J11'].includes(q.code)):[]},
    faults:a.faults,clockText:a.clock,closing:screen.words,summaryLine:screen.last,
    isTitle:screen.title,screen:t.words.screen,out:a.effects?.camerasOut,strobe:a.effects?.strobe,
    page:screen.tablet?screen.tabletWords:null,`);
  // Preserve only the actual display with its own pair of GL probes.
  // No sampled night, including the moving CCTV feed, is paused for a
  // second photo. No title frame is labelled a catch.
  const a=code.indexOf('async function photograph(r,label,shot,probe){'),b=code.indexOf('G.onSounds(',a);
  assert(a>0&&b>a);
  code=code.slice(0,a)+`async function photograph(r,label,shot,probe){
    check(!r.draws.omit&&r.draws.canvas>0,'no picture '+label);
    const v=shot.state;
    for(const t of [v,probe.state])check(t.step===r.clock&&t.counts.pictures===r.count&&
      t.phase===r.phase&&t.game.steps===r.game.steps&&t.game.phase===r.game.phase&&
      t.views===2&&t.words.prompt===r.prompt&&t.way.pulses===r.pulses,'live drift '+label);
    shots.push({index:log.length-1,label,clock:r.clock,step:r.game.steps,
      display:{gl:probe.eyes,frame:r.count,identical:null},
      frames:[{mask:0,draws:r.draws,url:shot.url,gl:probe.eyes,frame:r.count,
        head:v.head,rig:v.rig,torch:v.torch,veil:v.veil,hide:v.hide,catch:v.catch,
        edge:v.way.drawn,words:v.words.promptLines}]});
  }
  `+code.slice(b);
  swap('r.clock-interruption.clock+interruption.catch.steps','r.clock-log[2].clock-interruption.step');
  swap("check(interruption.phase==='caught'&&t.catch,'not a recorded catch');",
    "check(interruption.phase==='dawn'&&!t.catch&&interruption.result.win,'not the expected dawn');");
  swap('let at=t.catch.steps;',`let at=interruption.clock-log[2].clock-interruption.step;
    check(at===0&&interruption.step===${end},'wrong dawn time');`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain|leaveOut)\(/.test(code));
  new Function('return '+code);
  return {...p,code,payload,after:afterDawn};
}
export function readMorning(dir){
  return readPinned(dir,morning(),pin);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  const p=morning();eq(hash(p.rows),p.commands);
  console.log('Morning',p.rows.length,p.commands,sha(p.code),p.marks.join(','),p.after.join(','));
  if(op==='plan')assert(!dir);
  else{
    eq(op,'record');assert(dir);
    await recordPinned(dir,p,await build(),pin);
    const {v}=readMorning(dir);
    eq([v.interruption.step,v.interruption.result.win,v.final.phase],[end,true,'title']);
    eq(v.shots.length,p.marks.length+p.after.length);
  }
}
