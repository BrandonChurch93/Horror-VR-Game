// R652. Keep the R651 grip, movement and rules checks on *both*
// installations. Test each picture against the module that generated it.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {game} from './drape-id.mjs';
import {game as stock} from './coat-id.mjs';
import {managed,pairs,schedule} from './drape-live.mjs';
import {route} from './coat-route.mjs';
import {trace,outcome,software as validate} from './coat-check.mjs';
import {simulate,distance,drawn} from './drape-replay.mjs';
const eq=assert.deepStrictEqual;
const close=(x,y,s)=>assert(Math.abs(x-y)<1e-6,s+' '+x+' / '+y);
const round=x=>+x.toFixed(6);
export function returnPath(samples,p,trial){
  const start=p.labels.draw199;
  const fall=XR.way.pull/(hz*XR.way.back);
  const length=Math.ceil(.199/fall);eq([hz,XR.way.pull,XR.way.back,length],[60,.2,.4,24]);
  const rows=samples.filter(x=>x.k>=start&&x.k<=start+length);
  eq(rows.map(r=>r.k),Array.from({length:length+1},(_,i)=>start+i));
  for(const [i,{k,target,d,coats}] of rows.entries()){
    const want=Math.max(0,.199-i*fall);
    close(target,want,'bar return '+k);
    close(d,trial?want:0,'coat return '+k);
    eq(coats.drawn,drawn(false,d),'return geometry '+k);
  }
  const first=rows.find(x=>x.target===0);
  eq(first.k,start+length);eq(first.d,0);
  return rows.filter((_,i)=>[0,1,12,23,24].includes(i))
    .map(r=>[r.k,round(r.target),round(r.d),r.coats.drawn[0][2]]);
}
export async function replay(v,p,e,expected){
  const trial=expected.game===game;
  assert(trial||expected.game===stock);
  const ref=await simulate(e,p,expected.game),stats=trace(v,p,expected,ref,stock);
  const samples=[];
  for(const [i,a] of ref.frames.entries()){
    const q=v.log[a.i],b=ref.samples[i],k=q.game.steps;
    const label=p.mode+' '+k;
    eq([k,q.coats],[b.k,b.coats],label+' rendered cover');
    const target=distance(q.edge,q.bar,q.game.phase);
    close(target,b.target,label+' outside bar');
    const d=trial?target:0;
    eq(q.coats.drawn,drawn(q.absent,d),label+' visible geometry');
    if(d>0){
      eq([q.phase,q.game.phase,q.absent,q.cur?.mode],['night','free',false,'in'],label);
      assert(Math.abs(q.coats.drawn[0][2]+.075-q.bar[2])<.000053,label+' corner');
    }
    samples.push({k,target,d,coats:q.coats});
  }
  let reset=null;
  if(p.attempt==='short'){
    const k=p.labels.draw199,rows=v.log.filter(q=>q.game.steps>=k&&q.game.steps<=k+24);
    for(const [i,q] of rows.entries()){
      eq([q.head,q.hand,q.game.torch,q.cur.held,q.cur.spent,q.intent.use,q.game.phase],
        [rows[0].head,rows[0].hand,rows[0].game.torch,i===0,false,false,'free'],p.mode+' fixed pose '+i);
    }
    reset=returnPath(samples,p,trial);
  }
  return {...stats,moving:samples.filter(x=>x.d>0).length,reset};
}
export const software=(roots,cases)=>validate(roots,cases,schedule,replay);

async function matrix(){
  const e=await engine(),records=[];let moves=0,checks=0,steps=0;
  async function both(p,name){
    const a=await simulate(e,p,stock),b=await simulate(e,p,game);
    // This is a drawing-only request. No game-step, prompt, sound,
    // rules callback, trigger, availability or win condition can differ.
    for(const key of ['summary','publicResult','beats','events','frames','offers','steps'])
      eq(a[key],b[key],name+' '+key);
    const result=outcome(b,p,stock);eq(result,outcome(a,p,stock),name);
    eq(a.samples.length,b.samples.length);
    const on=b.samples.filter(s=>s.d>0);
    checks+=b.samples.length;steps+=b.steps.length;moves+=on.length;
    for(const [i,s] of b.samples.entries()){
      const t=a.samples[i];eq([s.k,s.target,s.d,t.d],[t.k,t.target,t.target,0]);
      if(!s.d)eq(s.coats,t.coats);
      else assert.notDeepEqual(s.coats,t.coats);
    }
    const count=p.query.seed!==666&&p.target==='coat'&&p.sign===1&&!['miss','still'].includes(p.attempt);
    eq(on.length>0,count,name);
    if(count){
      const peak=Math.max(...on.map(q=>q.d));
      close(peak,p.attempt==='short'?.199:.2,name+' maximum');
    }
    const reset=name.startsWith('release')?returnPath(b.samples,p,true):null;
    records.push([name,result,hash(a.samples),hash(b.samples),reset]);
    if(p.mode)console.log('Compared',name,p.hand,p.query.seed,on.length,result.use,result.entered,result.terminal,result.end,JSON.stringify(reset));
  }
  for(const m of pairs)await both(managed(m),m);
  for(const seed of [621,1180])for(const hand of ['left','right'])for(const stand of ['entry','near'])
    for(const target of ['coat','gap'])for(const sign of [1,-1])
      await both(route({seed,hand,stand,target,sign,finish:2910}),[seed,hand,stand,target,sign].join('/'));
  for(const hand of ['left','right'])for(const attempt of ['miss','retry','short','still','nearGrip','late','blocked']){
    const p=route({hand,stand:hand==='right'?'near':'entry',seed:attempt==='blocked'?666:1180,
      delay:attempt==='late'?30:0,inside:attempt==='nearGrip',
      attempt:['nearGrip','late','blocked'].includes(attempt)?'full':attempt});
    await both(p,hand+'/'+attempt);
  }
  eq(records.length,pairs.length+32+14);
  console.log('Matched module replays',records.length,'pairs',steps,'steps',checks,'pictures',moves,'moved',hash(records));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await matrix();
