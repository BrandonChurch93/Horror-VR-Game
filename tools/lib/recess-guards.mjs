// R696. Have the grip, catch, eye and report readers reject a single
// false reading. Only change a private copy, never the play or archive.
// node tools/lib/recess-guards.mjs [out/work/recess543]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {matchPlay} from './lattice-check.mjs';
import {landmarks} from './crossing-play.mjs';
import {continueNight} from './transom-gallery.mjs';
import {schedule,order} from './recess-live.mjs';
import {open,report} from './recess-run.mjs';
import {cloth,outcome,awakeAt} from './recess-check.mjs';
import {sample,tablet,sight} from './recess-eyes.mjs';
const eq=assert.deepStrictEqual;
function alter(v,key,where,change){
  const list=v[key].slice(),j=list.findIndex(where);assert(j>=0,key);
  const q=structuredClone(list[j]),sig=hash(q);
  change(q);assert.notEqual(hash(q),sig,'inert change at '+key+' '+j);
  list[j]=q;return {...v,[key]:list};
}
const row=(k,f)=>v=>alter(v,'log',r=>r.game.steps===k&&r.night===1,f);
const beat=(k,f)=>v=>alter(v,'beats',b=>b.step===k,f);
const picture=(k,a,f)=>v=>alter(v,'shots',s=>s.step===k&&(s.age??0)===a,f);
export async function challenge(dir){
  const {result,store}=await open(dir),{api}=await engine(),failed=[];
  for(const id of order){
    const {v,observations}=result[id],p=schedule(id),fast=p.caught,end=p.last;
    const {slide,enter}=p.opts,sig=hash(v);
    function test(check,cases){
      const clean=check(v);
      for(const [what,edit] of cases){
        const name=id+': '+what,bad=edit(v);
        assert.throws(()=>check(bad),{code:'ERR_ASSERTION'},name);
        assert(!failed.includes(name));failed.push(name);
      }
      eq(check(v),clean);
    }
    const night=a=>({...a,log:a.log.slice(0,p.rows.length)});
    test(a=>cloth(night(a),p),[
      ['wrong hide in focus',row(slide,r=>{r.game.focus.i=19;})],
      ['unpressed grip',row(slide-11,r=>{r.controls.left.buttons[1]=0;})],
      ['moved hand at start',row(slide-11,r=>{r.grasp.grip[0]+=.01;})],
      ['1 mm past handle',row(slide,r=>{r.bar[0]+=.001;})],
      ['use at 199 mm',row(slide-1,r=>{r.intent.use=true;})],
      ['lost use',row(slide,r=>{r.intent.use=false;})],
      ['second pulse',row(slide+1,r=>{r.pulses++;})],
      ['forced entry',row(enter,r=>{r.game.phase='hidden';})]
    ]);
    const ref=await continueNight(api,{...p,commands:hash(p.rows)});
    const check=a=>{
      const one=night(a),match=matchPlay(one,{...p,points:landmarks('clear')},ref,awakeAt);
      return outcome(one,p,ref,match);
    };
    test(check,[
      ['wrong accepted hide',beat(enter-1,b=>{b.input.hide=19;})],
      ['earlier use',beat(enter-1-per,b=>{b.input.hide=18;})],
      ['other curtain availability',beat(enter-1,b=>{b.witness.gallery[0]=0;})],
      ['changed final action',beat(end-1,b=>{b.caught='hidden';})],
      ['interrupted window repair',beat(end-1,b=>{b.progress[2][1]-=.25;})],
      ...fast?[
        ['lost footfall',beat(531*hz,b=>{b.witness.cast[2].heard-=.25;})],
        ['contact out of reach',beat(end-1,b=>{b.witness.cast[2].path=1;})]
      ]:[
        ['fabricated pursuit',beat(531*hz,b=>{b.witness.cast[2].mode='hunt';})],
        ['patrol found the guard',beat(37935,b=>{b.witness.cast[0].knows=18;})]
      ]
    ]);
    test(a=>report(a,p),[
      ['order of eyes changed',picture(slide,0,s=>{s.frames[0].mode='held';})],
      ['missing second eye',picture(slide,0,s=>{s.frames[0].gl.pop();})],
      ['missed comparison',picture(slide,0,s=>{s.frames.splice(-2,1);})],
      ['wrong previous night',a=>alter(a,'log',r=>r.night===1&&r.phase==='title',r=>{r.title[1]='';})],
      ['wrong next seed',a=>alter(a,'log',r=>r.night===2,r=>{r.seed++;})],
      ...fast?[
        ['early blackout',a=>alter(a,'log',r=>r.catch?.steps===84,r=>{r.caught.black=true;})]
      ]:[
        ['early sunrise',row(end-1,r=>{r.nightClock='6:00 AM';})]
      ]
    ]);
    if(!fast)test(a=>tablet(a,p),[
      ['obsolete alert',row(33060,r=>{r.tabletWords.jobs.push('J8');})],
      ['wrong hide on LCD',row(33060,r=>{r.player.hidden='H20';})]
    ]);
    const shot=observations.find(x=>x.s.step===slide);
    const seen=observations.map(o=>sample(o,p)),keys=sight(seen,p);
    function trial(why,k,age,edit){
      const copy=structuredClone(seen),q=copy.find(o=>o.k===k&&o.age===age);
      assert(q);edit(q);
      assert.throws(()=>sight(copy,p),{code:'ERR_ASSERTION'},why);
      failed.push(id+': '+why);
    }
    // Keep the geometry, step and other eye intact; change one byte.
    for(const [e,side] of ['left','right'].entries()){
      const live=Buffer.from(shot.b.live);live[3*640*e]^=1;
      assert.throws(()=>sample({...shot,b:{...shot.b,live}},p),{code:'ERR_ASSERTION'});
      failed.push(id+': altered '+side+' image');
      trial('missing '+side+' grip',slide,0,q=>{q.handle.grip[e].pixels=0;});
      trial('missing '+side+' figure',...keys[0],q=>{q.body.eyes[e].changed=0;});
      trial('no '+side+' head contrast',...keys.at(-1),q=>{q.body.eyes[e].headStrong=0;});
      if(!fast){
        trial('obscured '+side+' button',33060,0,q=>{q.lcd[e].blocked[8]=1;});
        trial('false clear '+side+' repair line',33060,0,q=>{q.lcd[e].grip.matched=0;});
      }
    }
    eq(sight(seen,p),keys);
    eq(hash(v),sig);
  }
  return {store:hash(store),rejected:failed};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const a=await challenge(process.argv[2]);
  console.log('Challenges',a.rejected.length,hash(a),JSON.stringify(a));
}
