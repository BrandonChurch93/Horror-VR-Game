// R589. A single complete VR visit. Audit it against the earlier loss,
// a separate game replay, and the same reach released one callback early.
// node tools/lib/desk-ward-check.mjs PREFIX CONTROL
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,dt} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {door} from './return-xr-check.mjs';
import {drawing,looking} from './return-xr-sight.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {catchLight} from './hand-beam-light.mjs';
import {load as before} from './turn-run-live.mjs';
import {warning} from './turn-run-trace.mjs';
import {build,load,checks} from './desk-ward-live.mjs';
import {trace,packets,sensor,contact,repair,off} from './desk-ward-trace.mjs';
import {run,light} from './desk-ward-light.mjs';
import {recorder,rulesCheck,screen,releaseEarly,stayLit} from './desk-ward-panel.mjs';
import {pixels,instruction,sharedDraw} from './desk-ward-pixels.mjs';

const eq=assert.deepEqual;
// Each additional comparison starts with the last (already counted)
// unmasked picture from the same pose. Only the next two are new draws.
export function drawingOnce(v,p){
  const reused=[],shots=v.shots.map((s,i)=>{
    if(!s.label.startsWith('ring-'))return s;
    const a=v.shots[i-1];
    sharedDraw(a,s);
    reused.push(s.step);
    return {...s,frames:s.frames.slice(1)};
  });
  eq(reused,checks(p));
  const frames=shots.flatMap(s=>s.frames.map(f=>f.frame));
  eq(frames.length,new Set(frames).size,'a counted picture was used twice');
  return {...drawing({...v,shots},p),reused};
}

// At each repair observation distinguish what the player can see from
// where the controller is aimed and what the game counts as a hold.
function overlap(live,photos,beam,job){
  return photos.rings.map((a,i)=>{
    const {k}=a,r=live.log.find(r=>r.game.steps===k);
    const b=beam.around.find(m=>m.k===k),j=job.timers.find(t=>t.k===k);
    const pic=photos.list.find(s=>s.step===k),joint=photos.overlap[i];
    eq([r.phase,r.game.tablet,r.torch.on,b.lit,b.on,r.actors[0].lit,j.ring],
      ['night',false,true,true,true,true,true]);
    eq([j.t,j.worked,j.down],[r.t,r.alerts[2].worked,r.recorder.panel.use]);
    eq([a.rgb,a.k],[pic.rgb,joint[0]]);
    const sides=a.eyes.map((e,side)=>{
      const g=pic.eyes[side];
      eq(joint[side+1],g.signal&&e.strong>0);
      assert(!e.outside&&e.strong<=e.count&&e.sections+e.missing.length===24);
      return {changed:e.strong,sections:e.sections,head:g.strong,contrast:g.cells,edges:g.edges,
        both:joint[side+1],clear:joint[side+1]&&!g.clipped&&e.inView};
    });
    return {k,t:j.t,down:j.down,paid:j.worked,lit:b.lit,aim:b.part,faces:b.triangles,sides};
  });
}

// These checks run on damaged copies after the real visit passed.
// The replay never reads any later sample to correct either hand.
async function failures(item,sim){
  const {v,plan:p}=item,items=[],L=p.labels;
  const reject=(id,op)=>{
    assert.throws(op,e=>e.code==='ERR_ASSERTION',id);items.push(id);
  };
  const cap=(a,b)=>recorder(a,b,sim.ref);
  const frame=(id,k,change,test)=>{
    const i=v.log.findIndex(r=>r.game.steps===k);
    assert(i>=0,id);
    const log=v.log.slice();change(log[i]=structuredClone(log[i]));
    reject(id,()=>test({...v,log},p,sim));
  };
  const beat=(id,k,change,test=rulesCheck)=>{
    const i=k/per,beats=v.beats.slice();assert(Number.isInteger(i));
    change(beats[i]=structuredClone(beats[i]));reject(id,()=>test({...v,beats},p));
  };
  frame('missing defence',L.on,r=>r.controls.right.buttons[0]=0,packets);
  frame('interrupted turn',L.on,r=>r.controls.right.axes[2]=0,packets);
  frame('missed run',L.sideways,r=>r.controls.left.axes[2]=0,packets);
  frame('untracked left grip',contact,r=>r.fit.inRig.left[0]+=.01,grips);
  frame('displaced midpoint',contact,r=>r.head.x+=.001,lenses);
  frame('omitted view',contact,r=>r.draws.omit=true,drawingOnce);
  frame('head moves under light',contact,r=>r.meter.bones[2][1][13]+=.001,light);
  frame('beam moved off hand',contact,r=>r.controls.right.pos[0]+=.05,light);
  frame('beam does not follow wrist',contact,r=>r.controls.right.rot=[0,0,0,1],light);
  frame('wrong head coverage',contact,r=>r.meter.counts[2][1]++,light);
  frame('ignored turn interpolation',L.on,r=>r.fit.body.look=r.rig.yaw,light);
  frame('paid shallow touch',contact-1,r=>r.alerts[2].worked=dt,cap);
  frame('early credit',contact,r=>r.alerts[2].worked=dt,cap);
  frame('missing finger',contact,r=>r.recorder.hand.tip[2]+=.05,cap);
  frame('press without hand',contact,r=>r.wish.use=true,cap);
  frame('left trigger fix',contact,r=>r.controls.left.buttons[0]=1,cap);
  frame('lost hold',L['paid-16'],r=>r.recorder.panel.use=false,cap);
  frame('wrong timer',L['paid-16'],r=>r.prompt='Hold the recorder button until the timer ends (3.8 s)',cap);
  frame('stationary cap',L['paid-16'],r=>r.recorder.panel.parts[0].value=1,cap);
  frame('premature green',repair-1,r=>r.recorder.signal.set='#30d060',cap);
  frame('stuck alarm',repair,r=>r.recorder.signal.set='#ff2a1a',cap);
  frame('stale camera',L.channel,r=>r.climate.drawn=r.recorder.feed.drawn=v.log[r.i-1].climate.drawn,screen);
  frame('empty camera',L['next-feed'],r=>r.recorder.feed.calls=0,screen);
  frame('missing right tablet projection',L['next-feed'],r=>{
    r.climate.eyes[1].worst=r.boardState.eyes[1].worst=-1;
  },screen);
  frame('tablet behind the left eye',L['court-feed'],r=>{
    r.climate.eyes[0].front=r.boardState.eyes[0].front=false;
  },screen);
  frame('false outage',L['court-feed'],r=>r.climate.words.noPicture='OFFLINE',screen);
  frame('wrong camera number',L['next-feed'],r=>r.climate.words.camera=4,screen);
  frame('light stays on',off,r=>r.torch.on=true,light);
  beat('wrong ray',contact-1,b=>{b.input.fx*=-1;b.input.fy*=-1;},sensor);
  beat('moving during hold',contact-1,b=>b.track[0][4][0]+=.01,sensor);
  beat('light without hold',contact-1+per,b=>b.recorder.lit=false);
  beat('credit doubled',contact-1+per,b=>b.recorder.job.prog+=dt);
  beat('cameras back early',repair-1-per,b=>b.recorder.blind=false);
  beat('no last alarm',repair-1-per,b=>b.sounds=b.sounds.filter(a=>a.what!=='fault'));
  beat('missed repair',repair-1,b=>b.events=b.events.filter(e=>e.type!=='fixed'));
  beat('lost advance warning',v.interruption.step-1-per,b=>b.sounds.find(s=>s.what==='music').near=[],warning);
  const i=v.interruption.i+1,log=v.log.slice();
  log[i]=structuredClone(log[i]);log[i].torch.aim[0]+=.1;
  reject('catch beam misses the head',()=>catchLight({...v,log}));
  const shots=v.shots.slice(),j=shots.findIndex(s=>s.label==='ring-'+contact);
  assert(j>0);shots[j]=structuredClone(shots[j]);shots[j].frames[0].frame++;
  reject('invented extra exposure',()=>drawingOnce({...v,shots},p));
  const ring=v.shots[j],r=v.log[ring.index];
  const shifted={...r,board:{...r.board,y:r.board.y-.1}};
  reject('misplaced countdown',()=>instruction(ring,shifted,v.shots[j-1],1,[0,0,0,0]));
  shots[j]=structuredClone(v.shots[j]);shots[j].frames[2].image.rgb='0'.repeat(64);
  await assert.rejects(()=>pixels({...item,v:{...v,shots}}),e=>e.code==='ERR_ASSERTION'&&e.message.includes('original RGB'));
  items.push('altered ring restoration');
  return items;
}

export async function check(item,api,b,old){
  const {plan:p,v,visit,observations}=item;
  const net=network(v,b),draw=drawingOnce(v,p),hands=grips(v,p),eyes=lenses(v),exit=door(v,p);
  const sim=await run(api,p),route=trace(v,p,sim.ref,old),roots=looking(v,p,sim.ref);
  const beam=light(v,p,sim),caught=catchLight(v),credit=rulesCheck(v,p);
  const job=recorder(v,p,sim.ref),pages=screen(v,p),photos=await pixels(item);
  const together=overlap(v,photos,beam,job),earlier=await releaseEarly(api,p,sim.ref);
  eq([draw.photos,eyes.count,eyes.count,job.report],
    [route.timing.draws,hands.poses/2,route.timing.packets+route.timing.tail,route.timing.report]);
  eq([p.labels.press,credit.end,credit.fixed[0][0],credit.work.length*per,job.required*hz],
    [contact,(repair-1)/hz,repair-1,repair-contact,repair-contact]);
  eq([credit.work[0][2],credit.work.at(-1)[2],earlier.last.worked],[dt,job.required,job.required-dt]);
  eq([pages.feed.map(u=>u.number),earlier.last.blind],[photos.list.filter(q=>q.camera).map(s=>s.camera),true]);
  eq(pages.fit.map(x=>[x.k,x.camera]),photos.list.filter(q=>q.camera).map(s=>[s.step,s.camera]));
  eq(route.receipt.added*hz,v.interruption.step-old.v.interruption.step);
  const keep=await stayLit(api,p,sim.ref);
  const ignored=await failures(item,sim);
  return {name:p.name,visit,observations,net,draw,hands,eyes,exit,route,roots,beam,caught,
    credit,job,pages,photos,together,earlier,keep,ignored};
}
export async function inspect(prefix,control){
  const {api}=await engine(),b=await build();
  try{
    const item=load(prefix,'guard'),old=before(control,'long'),result=await check(item,api,b,old);
    const data={build:b.summary,renderer:item.v.card,version:item.v.version,iwer:item.v.iwer,runs:[result]};
    return {...data,digest:hash(data)};
  }finally{b.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,control,...extra]=process.argv.slice(2);eq(extra,[]);assert(prefix&&control);
  const r=await inspect(prefix,control);
  console.log(JSON.stringify(r));console.log('Checked',r.digest,r.runs.length);
}
