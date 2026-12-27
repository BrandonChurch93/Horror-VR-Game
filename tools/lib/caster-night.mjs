// R784. Use the same title, three jobs, N31 throw, H22 entry and
// escape as R781. Compare the entire night's data with its own control.
// node tools/lib/caster-night.mjs left|right [control|trial|pair]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {hash} from './listener-walk.mjs';
import {lab,play} from './matins-room.mjs';
import {flight} from './clink-flight.mjs';
import {record,dawn} from './evensong-input.mjs';
import {chair} from './swivel-object.mjs';
import {mm} from './swivel-clearance.mjs';
import * as fixed from './caster-roll.mjs';
import {fit,route,grips} from './caster-space.mjs';

const eq=assert.deepStrictEqual;
const baselines={
  left:'b8be4aaccf12f04e3a6049bec5453ab3b6058a37319f745cf38c4d3b05ca7e4a',
  right:'d13fa898a1b082fe2704b74a8632086b64e5ed11a8c0c70ac774687d968b7766'
};
function office(pool){
  const clatter=JSON.parse(read('data/props.json')).clatter,old=[];
  pool.props.copies.traverse(m=>{if(m.userData.prop==='clatter')old.push(m);});
  const assets=pool.room.ids.map(r=>[r,JSON.parse(read('data/rooms.json'))[r].sha256]);
  return {...pool,clatter,old,assets,floor:pool.room.group.getObjectByName('lobby_floor')};
}
export async function night(lab,hand,trial,show,driver){
  const {track,sample,inspect,travel}=driver??fixed;
  const p=record(hand,'after'),m=p.marks,cast=flight(p),pool=office(lab.pool),model=chair();
  const g=fit(pool,model,driver),motion=route(g),hands=grips(g.bounds),advance=track(g.home);
  const poses=[],hides=[],bin=pool.old[0].instanceMatrix.array,saved=bin.slice();
  const begin=m.move,end=m.east,impact=m.release+55;
  let best=Infinity,near,raw,heldOut=Infinity;
  const r=await play(lab,p,ctx=>{
    cast.watch(ctx);
    const {scene,game,k,elapsed,phase,api}=ctx,b=game.body.state;
    if(elapsed||!['night','dawn'].includes(phase))return;
    if([m.hidden,m.push,m.out,m.free].includes(k))hides.push([k,b.phase,b.hidden,ctx.state.way.pulses]);
    if(k<begin||k>end)return;
    // The last five stationary ticks at the window are coalesced.
    // Starting with that pose, we require adjacent ticks through impact.
    eq([k,b.steps,ctx.row.n,b.phase],[begin+poses.length,k,k===begin?5:1,'free']);
    const q={pool,b,scene,session:game.session,things:game.things,body:game.body,hand};
    const body=advance(b,q),d=Math.hypot(body.x,body.z);
    if(d<best){best=d;near=k;}
    const row=[k,b.x,b.z,b.yaw,b.pace,b.holding,api.copyAt('N31').at];
    if(trial){
      const v=sample(q,model,g.home,body),stock=api.copyAt('N30'),cup=api.copyAt('N31');
      eq([v.age,stock.shown,stock.home],[null,true,g.home]);motion.add(v);
      saved.set(bin);
      inspect(q,model,v,t=>{
        eq([t.distance,t.turn,t.age,api.copyAt('N30').shown],[v.distance,v.turn,null,false]);
        eq(api.copyAt('N31'),cup);
        hands.see(t,k<impact);show?.(t,ctx);
      });
      eq(api.copyAt('N30'),stock);eq(api.copyAt('N31'),cup);eq(saved,bin);
      eq(model.root.parent,null);
    }
    poses.push(row);
  },data=>{raw=data;});
  const f=cast.finish();
  eq([r.finish,r.stop,r.frames,hash(r)],['dawn',dawn,16683,baselines[hand]]);
  eq([begin,end,poses.length,f.release,f.floor[0],near,mm(best)],[41550,41903,354,41805,impact,41688,166.667]);
  eq(r.events.filter(e=>e[1]==='fixed').map(e=>e[2]),['J3','J6','J11']);
  eq(r.events.filter(([k])=>k>=begin),[[41775,'hunt','listener'],[41865,'thrown',null],
    [42255,'hide','H22'],[42990,'unhide',null],[43140,'hunt','statue']]);
  eq(hides.map(v=>v.slice(0,2)),[[42256,'hidden'],[42934,'hidden'],[42946,'exiting'],[42991,'free']]);
  // The full title-to-dawn log records every body step to 1 µm. Check
  // that the inspection window contains every close approach and the
  // entire return, not just selected hand positions near the throw.
  const min=g.bounds.min,max=g.bounds.max;
  for(const [k,x,z] of raw.steps){
    if(k>=begin&&k<=end)continue;
    heldOut=Math.min(heldOut,Math.max(min.x-x,x-max.x,min.z-z,z-max.z));
  }
  assert(heldOut>.040001,heldOut);
  const proof={motion:motion.report(),gloves:hands.report()};
  const control={hand,episode:hash(r),body:r.body,events:r.rules,flight:hash(f),floor:f.floor,poses:hash(poses),
    first:begin,last:end,closest:near,gapOutside:mm(heldOut-.040001),hides,next:r.next};
  if(trial){
    const v=proof.motion;
    eq([v.steps,v.peak,proof.gloves.poses],[354,mm(travel),354]);
    eq(Object.values(proof.gloves.intervals),[353,353,353,309]);
    assert(Object.values(proof.gloves.swept).every(d=>d>0));
    assert(v.begin>begin&&v.returned<end&&v.separation>0);
  }
  console.log(trial?'Trial':'Original',hash(control),JSON.stringify(control));
  if(trial)console.log('Yield',hash(proof),JSON.stringify(proof));
  return {control,proof:trial?proof:null};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,op='pair']=process.argv.slice(2);assert(['left','right'].includes(hand)&&['pair','trial','control'].includes(op));
  const room=await lab();
  const a=op==='trial'?null:await night(room,hand,false);
  const b=op==='control'?null:await night(room,hand,true);
  if(a&&b){eq(a.control,b.control);console.log('Identical',hand,hash(b));}
}
