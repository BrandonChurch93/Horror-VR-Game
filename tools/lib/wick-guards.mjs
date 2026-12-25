// R694. Change only private copies; no damage to the saved recording.
// DIORAMA=out/work/diorama532 node tools/lib/wick-guards.mjs [folder]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {open} from './wick-run.mjs';
import {schedule} from './wick-live.mjs';
import {compare} from './wick-check.mjs';
import {frame,faces} from './wick-eyes.mjs';
import {order,extend} from './wick-exit.mjs';
import {isolates} from './wick-play.mjs';
import {cut} from './bolt-route.mjs';

const eq=assert.deepStrictEqual;
export function challenge({result:{tablet:a},original}){
  const {v,observations}=a,p=schedule('tablet'),old=original.v;
  const protectedVisit=hash(v),checks=[];
  const reject=(name,fn)=>{
    assert.throws(fn,{code:'ERR_ASSERTION'},name);
    assert(!checks.includes(name));checks.push(name);
  };
  const baseline=hash(compare(v,old));
  function change(name,key,at,edit){
    const rows=v[key].slice(),index=rows.findIndex(at);
    assert(index>=0,name);
    const item=structuredClone(rows[index]);
    edit(item);assert.notEqual(hash(item),hash(rows[index]),name);
    rows[index]=item;
    reject(name,()=>compare({...v,[key]:rows},old));
  }
  const age=n=>r=>r.catch?.steps===n,photo=n=>s=>s.step===cut&&s.age===n;
  change('extra squeeze','log',r=>r.game.steps===18010,r=>r.controls.left.buttons[1]^=1);
  change('new step after impact','log',age(3),r=>r.game.steps++);
  change('different patrol','log',age(5),r=>r.actors[1].mode='patrol');
  change('moved headset','log',age(13),r=>r.head.z+=.001);
  change('extra clock tick','log',age(16),r=>r.clock++);
  change('early cut','log',age(84),r=>r.caught.black=true);
  change('wrong eye at twelve','shots',photo(12),s=>s.draw.eyes.reverse());
  change('moved eye for one new step','shots',photo(15),s=>s.draw.eyes[1].view[12]+=.001);
  change('unequal old and new RGB','shots',photo(22),s=>s.frames[0].rgb='wrong');
  change('mislabeled omission','shots',photo(17),s=>s.frames.find(f=>f.mode==='plate').mode='case');
  const sample=n=>observations.find(o=>photo(n)(o.s));
  const twelve=sample(12),before=hash(frame(twelve,p)),{b,s,r}=twelve;
  const raw=Object.values(b).map(sha);
  for(const key of ['live','noLamp','plate','plateLamp','case','caseLamp','steel','steelLamp','again']){
    const rgb=Buffer.from(b[key]);rgb[3*v.eye]^=1;
    reject('right eye byte: '+key,()=>frame({s,r,b:{...b,[key]:rgb}},p));
  }
  reject('replaced with later live view',()=>frame({s,r,b:{...b,live:sample(22).b.live}},p));
  reject('wrong fade',()=>frame({s,r:{...r,veil:{...r.veil,dark:0}},b},p));
  reject('lining flagged as visible',()=>frame({s:{...s,occluders:{...s.occluders,lining:true}},r,b},p));
  reject('wrong stage of entry',()=>frame({s,r:{...r,game:{...r.game,phase:'hidden'}},b},p));
  const walls=structuredClone(s.faces);
  walls.plate[0]=walls.case[0];
  reject('overlapping plate and box',()=>faces({...s,faces:walls}));
  reject('incomplete steel',()=>faces({...s,faces:{...s.faces,steel:s.faces.steel.slice(1)}}));
  const plans=Object.fromEntries(order.map(k=>[k,extend(k)]));
  const base=isolates(plans);
  for(const k of order){
    const plan=structuredClone(plans[k]);
    plan.rows.at(-1).right.axes[2]=1;
    plan.commands=hash(plan.rows);
    reject('unplanned stick: '+k,()=>isolates({...plans,[k]:plan}));
  }
  eq(isolates(plans),base);eq(before,hash(frame(twelve,p)));eq(Object.values(b).map(sha),raw);
  eq(baseline,hash(compare(v,old)));eq(hash(v),protectedVisit);
  console.log('Refused',checks.length,'corruptions',hash(checks),JSON.stringify(checks));
  return checks;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  challenge(await open(process.argv[2]));
