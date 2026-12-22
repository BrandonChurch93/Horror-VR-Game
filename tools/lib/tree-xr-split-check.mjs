// R571. Check a saved, unedited visit against a second run of the
// matching game with the Touch Plus inputs. The browser does not use
// the second run to play. Run from each game root, before combining.
// node PATH/tree-xr-split-check.mjs original|trial DIR REV
import {readFileSync as read,realpathSync,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash,hz,per,dt} from './listener-walk.mjs';
import {beam} from './tree-xr-dawn-trace.mjs';
import {shift} from './tree-xr-device.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {load,candidate,original} from './tree-xr-split-live.mjs';
import {play,summary} from './tree-xr-rim.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6),json=o=>JSON.parse(JSON.stringify(o));
const {engine}=await import(pathToFileURL(resolve('tools/lib/dock-throw-replay.mjs')).href);
eq([hz,per,dt],[60,15,.25]);
function checkRule(x,q,p,i){
  const id='callback '+i;
  const {witness:w,security:s}=x;
  const {t,guard,hidden,entering,mode,at,dist,heard}=w;
  eq([x.step,t,s.t],[per*i,i*dt,i*dt],id+' clock');
  // The rules callback fires just before the new body step. Its beam
  // came from the preceding step; the next controller may already differ.
  const packet=p.timeline.findIndex(y=>y.i>=3&&y.k>=x.step);
  eq(q.i,p.timeline.findIndex(y=>y.i>=3&&y.k>x.step),id+' containing input');
  const input={...q.input,...(i?beam(q.input,p.rows[packet].right.rot):{})};
  let worst=0;
  for(const k of ['fx','fy','fup','x','y']){
    if(Object.is(input[k],x.input[k]))continue;
    const d=Math.abs(input[k]-x.input[k]);
    assert(d<=((k==='x'||k==='y')?2**-46:3e-11),id+' '+k+' '+d);
    worst=Math.max(worst,d);input[k]=x.input[k];
  }
  const want=t>=26;
  eq([x.jobs,x.progress],[want?[['J4',q.fixed]]:[],want?[['J4',q.work]]:[]],id+' timers');
  for(const j of [0,1])assert(Math.abs(guard[j]-q.guard[j])<=2**-46,id+' position '+j);
  assert(Math.abs(dist-q.dist)<=2**-45,id+' range');
  if(i){
    eq([x.input.x,x.input.y],guard,id+' supplied position');
    eq([q.input.x,q.input.y],q.guard,id+' reconstructed position');
  }
  const {step:k,rule,phase,events,sounds,wet}=x;
  eq(json({i:q.i,k,t,rule,phase,guard,hidden,entering,mode,at,dist,heard,events,sounds,wet,
    input:x.input,fixed:x.jobs[0]?.[1],work:x.progress[0]?.[1]}),json({...q,guard,dist,input}),id);
  eq(wet,want&&q.fixed<0?[1,5]:[],id+' water');
  return worst;
}
function checkPad(r,p,i){
  const id='controller '+i,{loss,...literal}=p.rows[i];
  const gap=!!loss,skip=!p.payload.allow.includes(i);
  eq([r.i,r.label,r.game.steps],[i,p.payload.photos[i]??'',p.timeline[i].k],id+' sample');
  eq(r.controls,json(literal),id+' physical pad');
  eq(r.tracking,{gap,grip:1,ray:1,masked:+gap},id+' readout');
  eq(r.raw,json(gap?literal.left.pos:literal.left.pos.map((v,k)=>Math.fround(v+shift('left')[k]))),id+' raw grip');
  eq([r.pads,r.present,r.source,r.seen,r.views,r.tier,r.light,r.wish.hands,r.phase],
    [['left','right'],true,'VR sticks and hands','visible',2,'quest','right',2,i<2?'title':'night'],id);
  eq([r.draws.omit,r.draws.canvas>0,r.draws.skipped>0],[skip,!skip,skip],id+' draw');
}
function checkWheel(r,f,trial){
  const id='valve '+f.i,g=r.wheel,h=g.left,j=r.alerts[0];
  eq([g.real,g.adopted,g.drawn,g.body,g.sweep,g.work,g.broken,g.use,g.right.held],
     [true,true,false,'valve_wheel@J4',120,f.work,f.fixed<0,f.use,false],id+' binding');
  eq([r.i,r.t,r.game.steps,r.player.room,!!r.grasp,h.held,h.takes,h.lets],
     [f.i,f.t,f.k,'storage',f.grasp,f.held,f.takes,f.lets],id+' hold');
  eq([r.rim.length,r.rim[0].body,r.rim[0].value],[1,g.body,g.value],id+' model');
  assert(Math.abs(g.angle+g.value)<1e-6,id+' rotation');
  eq([round(g.angle+120),round(h.travel),round(g.lag)],[f.angle,f.travel,f.lag],id+' travel');
  eq([j.code,j.worked,j.secs,j.fixedAt,r.water],
    ['J4',f.work,6,f.fixed,f.fixed<0?['storage','corridor']:[]],id+' alert');
  eq(r.prompt,f.fixed<0?'Turn the wheel valve shut ('+(6-f.work).toFixed(1)+' s)':null,id+' text');
  if(r.prompt)eq(r.inside.map(e=>e.ahead&&e.whole),[true,true],id+' clipped text');
  if(trial&&[226,242].includes(r.i))eq([h.held,g.use],[false,false],id+' untracked hold');
}
function packets(v,p,ref,trial){
  const {rows,timeline,marks,payload}=p,frames=ref.frames;
  eq([v.log.length,v.beats.length,v.shots.length,v.eye,v.interruption,v.stop,v.final.phase],
    [rows.length,Math.ceil(timeline.at(-1).k/per),11,640,null,null,'night']);
  eq([v.first.seed,v.first.night,v.first.player.room,v.first.step],[666,1,'office',0]);
  let worst=0;
  eq(v.beats.length,ref.beats.length);
  for(const [i,x] of v.beats.entries())worst=Math.max(worst,checkRule(x,ref.beats[i],p,i));
  eq(v.beats.filter(b=>b.input.fix===0).map(b=>b.security.t),ref.paid);
  eq(v.beats.filter(b=>b.sounds.some(s=>s.what==='fixing'&&s.job==='J4')).map(b=>b.security.t),ref.paid);
  const work=[];
  for(const [i,r] of v.log.entries()){
    checkPad(r,p,i);
    eq([r.clock,r.count],[v.log[2].clock+(i===0?-hz:timeline[i].k),v.log[0].count+i],'clock '+i);
    if(i>=marks['ready-hand']){
      checkWheel(r,frames[i-marks['ready-hand']],trial);
      if(r.tracking.gap){
        const prev=v.log[i-1],next=v.log[i+1];
        eq([r.controls.n,r.game.steps,r.nightSteps,r.t,r.count],[0,prev.game.steps,prev.nightSteps,prev.t,prev.count+1]);
        eq(r.wheel,prev.wheel,'no simulation tick during the missing sample');
        eq([next.tracking.gap,next.controls.left.buttons[1],next.game.steps],[false,1,r.game.steps+15]);
        if(i===241){
          const chord=Math.hypot(...next.controls.left.pos.map((u,k)=>u-r.controls.left.pos[k]));
          assert(Math.abs(chord-.292*Math.sin(Math.PI/12))<1e-5);
        }
      }
      if(r.label)work.push([i,r.label,r.t,r.game.steps,r.wheel.work,r.wheel.left.held,
        r.wheel.left.takes,r.wheel.left.lets,round(r.wheel.angle+120),r.prompt]);
    }
  }
  eq(v.shots.map(s=>[s.index,s.label]),Object.entries(payload.photos).map(([i,k])=>[+i,k]));
  const end=v.log.at(-1);
  eq([end.game.tablet,end.onGlove,end.tabletWords.sheet,end.tabletWords.jobs,end.wheel.work,end.water],
     [true,true,'Nothing broken right now.',[],6,[]],'after repair');
  const route=v.log.map(q=>[q.controls,q.raw,q.other,q.head,q.rig,q.torch,q.tracking,q.player?.room,
    q.game.steps,q.game.x,q.game.z,q.game.yaw,q.game.pitch,q.game.tablet]);
  return {work,route:hash(route),packets:v.log.length,steps:end.game.steps,beats:v.beats.length,
    paid:ref.paid,digest:hash(v.beats),worst};
}
async function pixels(v,folder){
  const expected=new Set(['visit.json.gz','observations.json.gz']),list=[];
  for(const s of v.shots){
    const [f]=s.frames,r=v.log[s.index];
    eq([s.frames.length,s.clock,s.step,f.mask,f.refresh,f.glError,f.frame,f.draws,f.rig,f.head,f.torch,f.words,f.feed],
       [1,r.clock,r.game.steps,false,false,0,r.count,r.draws,r.rig,r.head,r.torch,r.lines,r.feed],s.label);
    eq(f.gl.map(g=>g.eye),['left','right']);
    assert(f.gl.every(g=>g.lit>0&&g.mean>0)&&r.draws.canvas>0&&!r.draws.skipped);
    const [b]=await unpack(s,name=>{
      const path=join(folder,name);eq(realpathSync(path),resolve(path));
      assert(!expected.has(name));expected.add(name);return read(path);
    },v.eye);
    list.push([s.label,sha(b)]);
  }
  eq(readdirSync(folder).sort(),[...expected].sort());return list;
}
export async function verify(trial,dir,rev){
  eq(trial,rev!==original);
  const item=load(dir,rev),{v,plan,visit,observations}=item;
  const b=await candidate(rev),net=network(v,b);b.site.clean();
  const {api}=await engine(),ref=await play(api,plan);
  const key=packets(v,plan,ref,trial),pictures=await pixels(v,dir),rejected=[];
  const test=(name,run)=>{assert.throws(run,assert.AssertionError,name);rejected.push(name);};
  const n=plan.marks['missing-midway'],x=v.log[n],f=ref.frames.find(q=>q.i===n);
  test('extra movement',()=>checkPad({...x,game:{...x.game,steps:x.game.steps+1}},plan,n));
  test('one step picture',()=>checkPad({...x,controls:{...x.controls,n:1}},plan,n));
  test('lost ray',()=>checkPad({...x,tracking:{...x.tracking,ray:0}},plan,n));
  test('live substitute grip',()=>checkPad({...x,raw:v.log[n-1].raw},plan,n));
  test('replaced controls',()=>checkPad({...x,controls:v.log[n+2].controls},plan,n));
  test('reset timer',()=>checkWheel({...x,wheel:{...x.wheel,work:0}},f,trial));
  test('grip state',()=>checkWheel({...x,wheel:{...x.wheel,left:{...x.wheel.left,held:!f.held}}},f,trial));
  test('wrong rotation',()=>checkWheel({...x,wheel:{...x.wheel,value:0}},f,trial));
  test('wrong words',()=>checkWheel({...x,prompt:'Done'},f,trial));
  test('left eye cropped',()=>checkWheel({...x,inside:[{ahead:true,whole:false},x.inside[1]]},f,trial));
  test('dry corridor',()=>checkWheel({...x,water:[]},f,trial));
  const j=v.beats.findIndex(q=>q.input.fix===0),a=v.beats[j];
  test('skipped work',()=>checkRule({...a,input:{...a.input,fix:null}},ref.beats[j],plan,j));
  test('missing sounds',()=>checkRule({...a,sounds:[]},ref.beats[j],plan,j));
  test('moved guard',()=>checkRule({...a,witness:{...a.witness,guard:[0,0]}},ref.beats[j],plan,j));
  test('changed hunt',()=>checkRule({...a,witness:{...a.witness,mode:'missing'}},ref.beats[j],plan,j));
  return {rev,trial,net,visit,observations,program:v.program,build:v.summary,device:v.device,
    version:v.version,card:v.card,reference:summary(ref),key,pictures,rejected};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,rev,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['original','trial'].includes(mode));
  const v=await verify(mode==='trial',dir,rev);
  console.log(JSON.stringify(v));console.log('Verified split valve',hash(v));
}
