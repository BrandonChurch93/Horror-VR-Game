// R495. Reopen one independent sidestep; require the same controller route
// even if a real catch ends it early. A recorded catch is not a test crash.
// node tools/lib/van-side-read.mjs GAME ORIGINAL VISIT 35|12
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {side} from './van-side-route.mjs';
import {get,original,network} from './van-entry-read.mjs';
import {basis,control} from './van-entry-live.mjs';
import {boardLog,ink} from './van-entry-field.mjs';
import {inspect as readOld,at,images,view,row} from './van-right-read.mjs';
import {packets,events} from './van-xr-read.mjs';
import {examine} from './van-xr-pixels.mjs';
import {hash,hz,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
const near=(x,y,d=.000002)=>assert(Number.isFinite(x)&&Math.abs(x-y)<d,x+' vs '+y);
const title='Left grip on the edge: hide in here (Under the delivery van)';
const turn=Array.from({length:23},(_,i)=>3405+i);

export async function loadSide(game,reference,dir,degrees){
  assert([35,12].includes(degrees));
  const {record,data:v}=get(dir,'visit'),early=get(dir,'observations');
  eq(hash(original(v)),hash(early.data),'pre-encode observations');
  const ref=await basis(reference),route=side(),mode='side-'+degrees;
  const old=await readOld(game,reference,'right-new');
  eq(ref.record,old.record);eq(ref.observations,old.observations);
  eq([v.mode,v.control,v.stop,v.commands,v.tape],[mode,control,null,route.commands,route.tape]);
  for(const k of ['version','card','iwer','query','eye','before','first','device'])eq(v[k],ref.v[k],k);
  const timing=packets(v,route);
  eq(v.log.slice(0,219).map(r=>r.controls),ref.v.log.slice(0,219).map(r=>r.controls));
  eq(v.shots.slice(0,turn.length).map(s=>s.step),turn);
  const pkg=network(ref.v,v,degrees),path=events(v);
  eq([path.hand,path.hides.length],[null,0]);
  eq(v.beats.filter(b=>b.step<3375),ref.v.beats.filter(b=>b.step<3375));
  return {record,observations:early.record,mode,v,dir,route,degrees,timing,network:pkg,
    path,photos:await examine(v,dir),start:at(ref,3405).game};
}

export async function readTurn(item){
  const {v,degrees,start}=item;
  const a=at(item,3405),rows=[];
  const {words,resets,outside}=boardLog(v,degrees);
  const moves=resets.filter(q=>q.step>3405&&q.step<=3427);
  near(a.game.x,start.x);near(a.game.z,start.z);
  const distance=rules.player.run/hz;
  for(const k of turn){
    const r=at(item,k),i=k-turn[0],angle=Math.max(0,i-6)*2.5;
    eq([r.phase,r.game.phase,r.game.focus,r.hide.on,r.prompt,r.lines,r.board.fits,r.gloves],
      ['night','free',{kind:'hide',i:1},false,title,[title],true,'gloves']);
    eq([r.fit.leftShown,r.fit.rightShown,r.edge.mode,r.edge.code,r.pulses,r.controls.left.buttons[1]],
      [true,true,'in','H2',0,0]);
    eq(r.edge.handle,[3.8,.5,6]);
    near(r.fit.body.look,90-angle,.00005);
    near(r.head.pitch,-48,.00005);near(r.head.yaw,90-angle,.00005);
    near(r.game.x,a.game.x);near(r.game.z,a.game.z-Math.min(5,i)*distance);
    eq(r.wish.pace,i<=5?'run':'still');
    const {reset}=outside.find(b=>b.k===k),[normal,absent]=await images(item,k);
    const eyes=[0,1].map(e=>ink(r,normal,e)),actor=view(item,k).eyes.map(e=>e.changed);
    eq(normal.equals(absent),actor.every(x=>!x));
    rows.push({step:k,angle,reset,eyes,actor});
  }
  const hidden=v.log.filter(r=>r.hide.on||r.pulses);
  eq(hidden,[]);const last=at(item,3458);
  near(last.game.x,a.game.x-31*rules.player.walk/hz);
  near(last.game.z,a.game.z-5*distance);
  return {degrees,words,boards:outside.length,metres:a.game.z-at(item,3410).game.z,
    walkMetres:a.game.x-last.game.x,turns:moves,poses:turn.length,rows,
    clipped:rows.filter(r=>r.eyes.some(e=>!e.whole)).map(r=>r.step),
    edge:[0,1].map(e=>rows.filter(r=>r.eyes[e].left).map(r=>r.step)),
    firstFull:rows.filter(r=>r.step>=3415&&r.eyes.every(e=>e.whole))[0]?.step??null};
}
export function receipt(item){
  const {mode,record,observations,network,timing,photos,v,path}=item;
  const chase=photos.filter(p=>p.phase==='night'&&p.step>3427);
  return {mode,record,observations,network,timing,script:v.script,manifest:v.summary.manifest,
    tape:v.tape,commands:v.commands,used:hash(v.log.map(r=>r.controls)),beats:hash(v.beats),
    ticks:path.ticks,photos:hash(photos),last:path.lastRuleTime,consequence:path.consequence,
    actions:path.changes.filter(b=>b.t>=55),near:chase.map(row)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,ref,dir,d,...extra]=process.argv.slice(2);eq(extra,[]);
  const item=await loadSide(game,ref,dir,+d);
  console.log(JSON.stringify(receipt(item)));console.log(JSON.stringify(await readTurn(item)));
}
