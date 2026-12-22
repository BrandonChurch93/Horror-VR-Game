// R568 – check the actual night, not just a detached button. Run from
// the checkout being checked, with the matching versions of the QA tools.
// node tools/lib/tree-xr-gap-check.mjs original|trial
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,per,hz,dt} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {cases,play,tape,describe} from './tree-xr-gap.mjs';

const eq=assert.deepEqual,range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const change=['drift','grip','free','jump','edge','single','repair'];
const hold=range(964,995),drop=['finger','grip','lost','resume','single','repair','lift'];
const catches=['light','turn','pad','both'];
eq([hz,per,dt,XR.fix.in],[60,15,.25,.006]);
export function schedule(mode,trial){
  assert(Object.hasOwn(cases,mode));
  const guarded=trial&&change.includes(mode);
  if(['hover','shallow','away'].includes(mode))return [];
  if(['drift','jump'].includes(mode))return guarded?[]:[980];
  if(['edge','free'].includes(mode))return guarded?[]:hold;
  if(mode==='light')return range(964,980);
  if(mode==='repair'&&!trial)return range(963,994);
  if(drop.includes(mode)&&(!change.includes(mode)||guarded)){
    const end=['resume','repair'].includes(mode)?996:995;
    return range(964,end).filter(i=>i!==980);
  }
  return hold;
}
// A callback at boundary k is taken before body step k+1. Packet
// membership is derived from the clock rather than the job values.
export function checkNight(a,trial){
  const {mode,result:r,beats,frames,index,steps}=a;
  const hit=catches.includes(mode),last=hit?(mode==='light'?980:1008):1109;
  eq(index,last,mode);
  const paid=schedule(mode,trial),done=paid.length===32;
  const wanted=paid.map(i=>617+(i-963)*dt);
  const end=hit?mode==='light'?621.25:626.75:719.75;
  eq([r.reason,r.win,r.jobsFixed,r.hides,r.bumps,r.caughtBy,r.endT,beats.length],
    [hit?'caught':done?'dawn':'jobs left broken',done&&!hit,done?3:2,1,0,hit?'statue':null,end,1+end/dt],mode+' result');
  eq(beats.filter(q=>q.input.fix===2).map(q=>q.t),wanted,mode+' debit');
  eq(beats.filter(q=>q.input.fix===2).map(q=>q.i),paid,mode+' contact');
  const fixed=beats.flatMap(q=>q.events.filter(e=>e.type==='fixed').map(e=>[e.job,q.t]));
  eq(fixed,[['J4',131.75],['J6',324.5],...(done?[['J11',wanted.at(-1)]]:[])],mode+' fixes');
  eq(beats.filter(q=>q.t>=609.25&&!q.lit).map(q=>q.t),hit?[end]:[],mode+' held');
  const start=beats.find(q=>q.t===609.25).loc;
  for(const [i,q] of beats.entries()){
    eq([q.step,q.t],[per*i,dt*i],mode+' callback clock');
    if(q.t<609.25)continue;
    eq(q.input.flash,true,mode+' no trigger');
    if(q.lit)eq(q.loc,start,mode+' Statue must stay still');
    const paidTime=dt*wanted.filter(t=>t<=q.t).length;
    eq([q.work,!!q.out,q.done],[paidTime,paidTime<8,paidTime===8?wanted.at(-1):-1],mode+' camera '+q.t);
  }
  eq(frames.map(f=>f.i),range(962,index),mode+' packet sequence');
  const at=(i)=>frames[i-962];
  eq([at(962).tip,at(962).depth,at(962).worked],[[25.4,1.25,36.23],-.03,0],mode+' approach');
  for(const f of frames){
    const work=dt*paid.filter(i=>i<=f.i).length;
    eq([f.worked,f.broken,f.blind,f.lamp==='#30d060'],[work,work<8,work<8,work===8],mode+' signal '+f.i);
    if(f.i>=963&&f.i<=996){
      const touched=paid.includes(f.i)&&work<8;
      eq([f.use,f.pressed],[touched,touched?0:-1],mode+' key '+f.i);
    }
  }
  if(mode==='repair'){
    eq([at(963).pads,at(963).hands,at(980).pads,at(980).hands],Array(4).fill([true,true]));
    eq([at(963).worked,at(979).worked,at(980).worked,at(995).worked,at(996).worked],
      trial?[0,4,4,7.75,8]:[.25,4.25,4.5,8,8]);
    eq([at(979).depth,at(981).depth,at(979).tip,at(981).tip],[.008,.008,[25.4,1.25,36.192],[25.4,1.25,36.192]]);
    if(!trial)eq([at(963).depth,at(980).depth],[.011001,.049001]);
    eq([at(1004).table,at(1004).blind,at(1004).broken,at(1004).lamp],[true,false,false,'#30d060']);
  }
  if(hit){
    const q=beats.at(-1),angle=Math.atan2(-q.input.fx,-q.input.fy)*180/Math.PI;
    assert(Math.abs(angle-({light:-30,pad:-45,turn:-51,both:-51})[mode])<1e-6);
    eq([at(index).ray,at(index).hands,at(index).pads],[null,[true,false],[true,mode!=='pad']]);
  }
  eq(a.body,hash(steps));
  return {mode,paid:paid.length,camera:done?wanted.at(-1):null,loss:hit?end:null};
}
function negatives(a,trial){
  const denied=[];
  const test=(name,change)=>{
    const copy={...a,frames:structuredClone(a.frames),result:{...a.result},beats:a.beats.slice()};
    change(copy);
    assert.throws(()=>checkNight(copy,trial),assert.AssertionError,name);denied.push(name);
  };
  const frame=(x,i)=>x.frames[i-962];
  test('paid while clear',x=>{frame(x,963).worked+=.25;});
  test('lost history',x=>{frame(x,980).worked=0;});
  test('no resume',x=>{frame(x,981).pressed=-1;});
  test('lamp ahead',x=>{frame(x,980).lamp='#30d060';});
  test('dead feed',x=>{frame(x,1004).blind=true;});
  test('no title win',x=>{x.result.win=false;});
  test('missing rules beat',x=>{x.beats.splice(2485,1);});
  test('substitute controller',x=>{frame(x,963).pads=[false,true];});
  test('turn into catch',x=>{x.beats[2507]={...x.beats[2507],lit:false};});
  return denied;
}
export async function suite(trial){
  const {api}=await engine(),rows=[],retained={};let bad;
  for(const mode of Object.keys(cases)){
    const a=await play(api,tape(mode)),q=describe(a);
    const m=checkNight(a,trial);
    if(mode==='repair')bad=negatives(a,trial);
    // Everything before the first intervention remains evidence,
    // including the warning, H15 entry, J4, J6 and approach to J11.
    const prefix=hash(a.beats.filter(b=>b.t<=616.75));
    const path=hash(a.steps.map(s=>s.slice(0,9)));
    const row={...q,...m,prefix,path};
    if(!catches.includes(mode)&&rows.length)eq(path,rows[0].path,mode+' body');
    if(rows.length)eq(prefix,rows[0].prefix);
    retained[mode]=[q.callback,q.body];rows.push(row);
    console.log(mode,m.paid,m.camera,q.end,q.t,q.aim);
  }
  for(const x of ['lost','lift'])eq(retained[x],retained.finger);
  for(const x of ['hover','shallow','away'])eq(retained[x],retained.hover);
  eq(retained.turn,retained.both);
  if(trial){
    for(const x of ['free','edge','drift','jump'])eq(retained[x],retained.hover,x);
    for(const x of ['single','grip'])eq(retained[x],retained.finger,x);
    eq(retained.repair,retained.resume);
  }else for(const x of ['free','edge','single','grip'])eq(retained[x],retained.clear,x);
  eq(retained.rayOnly,retained.clear);
  eq(retained.handle,retained.clear);
  return {trial,rows,bad};
}
export function compare(a,b){
  eq([a.trial,b.trial],[false,true]);eq(a.bad,b.bad);
  const differs=[];
  for(const v of [a,b])eq(v.rows.map(q=>q.mode),Object.keys(cases));
  for(const [i,old] of a.rows.entries()){
    const x=b.rows[i];
    eq([x.mode,x.commands,x.index,x.prefix,x.path,x.unlit],[old.mode,old.commands,old.index,old.prefix,old.path,old.unlit]);
    if(change.includes(x.mode)){
      assert.notEqual(x.callback,old.callback,x.mode);differs.push(x.mode);
    }else eq(x,old,x.mode);
  }
  eq(differs.sort(),[...change].sort());
  return {same:a.rows.length-differs.length,differs,negatives:a.bad.length,original:hash(a),trial:hash(b)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(['original','trial'].includes(mode));
  const record=await suite(mode==='trial');
  console.log(JSON.stringify(record));console.log('Checked controller gaps',hash(record));
}
