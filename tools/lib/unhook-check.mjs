// R750. Run from the title with the same controller tape, once through
// R749 and once with the withdrawal layer. The glove may change. The
// object, scene, controller, walking, offers and hearing must not.
// node tools/lib/unhook-check.mjs [left|right|controls]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {prepare} from './caddy-route.mjs';
import {snapshot,summary} from './caddy-check.mjs';
import {cartSamples,collider} from './caddy-contact.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {handReach} from '../../src/xr/numbers.js';
import {paths as previous,play} from './setdown-input.mjs';
import {routes,trial} from './regrip-input.mjs';
import {copy as before} from './regrip-copy.mjs';
import {copy,limits} from './unhook-copy.mjs';
import {pull,paths} from './unhook-input.mjs';
import {sample,sweep} from './unhook-sweep.mjs';

const eq=assert.deepStrictEqual,V=(...v)=>new T.Vector3(...v),hands=['left','right'];
const mm=x=>+(1000*x).toFixed(3);
const release=1072,last=1092,again=1132;
const near=(a,b,tag)=>assert(Math.abs(a-b)<2e-6,tag+' '+a+' vs '+b);
const edges=(list,s,what)=>{if(list.at(-1)?.[1]!==what)list.push([s,what]);};

export function clatter(r){
  const want=r.landings.map(([s,x,,z])=>[Math.ceil(s/per)*per,'clatter',+x.toFixed(2),+z.toFixed(2)]);
  eq(r.beats.flatMap(b=>b.sounds.filter(e=>e.thing==='N12'&&e.what==='landed')
    .map(e=>[b.step,e.kind,e.x,e.z])),want);
  eq(r.beats.flatMap(b=>b.told.filter(e=>e.what==='N12'&&e.type==='thrown').map(()=>b.step)),
    want.map(x=>x[0]));
  return want;
}

function measure(rows){
  let peak=-1,at=0,latest=release-1,travel=0,prior;
  const lag=[];
  for(const {s,p,raw} of rows){
    if(s<release||s>last)continue;
    const d=p.distanceTo(raw);
    if(d>peak){peak=d;at=s;}
    if(d>1e-6)latest=s;
    if(prior)travel=Math.max(travel,prior.distanceTo(p));
    lag.push(mm(d));prior=p;
  }
  eq(lag.length,last-release+1);
  return {peak:mm(peak),at,back:latest+1,travel:mm(travel),lag};
}

export async function pair(pool,old,g,hand,key){
  const {rows,marks}=pull(key),tape=hash(rows),tag=hand+' '+key;
  const ref=[],seen=[],modes=[],offers=[],different=[];
  const push=(q,poses)=>{
    const {scene,instances,skin}=snapshot(q),t=q.trial;
    const fixed=[q.b.steps,scene,instances,t.mesh.visible,t.mesh.matrixWorld.toArray(),
      q.state.hand,q.state.offer,q.state.canTake,q.body.seat(),q.b.holding,q.o.air,q.o.broken];
    const raw=q.state.hand&&V(...q.state.hand);
    const p=pool.hands.left.group.getWorldPosition(V());
    const record={s:q.b.steps,raw,p,mode:t.state.mode,skin,fixed:hash(fixed)};
    poses.push(record);return record;
  };
  const a=await old.run(pool,rows,{hand,mount:old.mount,observe:q=>push(q,ref)});
  eq(hash(rows),tape);
  const cart=cartSamples(),counts={draws:0,between:0,active:0,restored:0};
  let prior,faces,guard,base,maxError=0;
  const r=await g.run(pool,rows,{hand,mount:g.mount,observe(q){
    const {b,trial:t,state,hands,body,o,i,frames}=q,s=b.steps;
    const glove=pool.hands.left,model=t.mesh,arm=t.state.withdraw;
    const cur=push(q,seen),control=ref[frames];
    eq(cur.fixed,control.fixed,tag+' scene '+s);
    if(arm){
      eq(control.mode,'over ring');
      eq(arm.direction,(hand==='left')!==(key==='mirror')?'across':'back');
      near(cur.raw.distanceTo(cur.p),arm.offset,tag);
      counts.active++;
      if(arm.free){
        eq(arm.weight,0);near(arm.offset,0,tag);counts.restored++;
      }
    }else eq([cur.skin,cur.mode],[control.skin,control.mode],tag+' unaffected draw '+s);
    if(cur.skin!==control.skin)different.push(s);
    if(s<release-1)return;
    if(prior)eq(prior.s+1,s,tag);
    eq([t.state.raw,model.visible,glove.group.parent.visible,glove.group.parent.scale.x],
      [state.hand,true,true,hand==='left'?1:-1]);
    const d=Math.hypot(cur.raw.x-o.x,cur.raw.z-o.z);
    const reach=handReach(o.take,rules.hand.use);
    eq(reach,.35);
    const offer=b.holding<0&&!o.air&&body.takeable()===i&&d<=reach;
    eq([hands.offered(),state.offer,state.canTake],[offer?i:-1,offer?i:-1,offer],tag+' offer '+s);
    if(s>=release){
      edges(modes,s,cur.mode);edges(offers,s,offer);
      eq(b.holding===i,s>=again,tag+' held '+s);
      eq(o.air,s<1083);
    }
    if(s===marks.miss.step){near(d,.351,tag);eq([offer,q.row[hand].buttons[1]],[false,1]);}
    if(s===1092||s===1093||s===1122){
      eq([offer,q.row[hand].buttons[1]],[s>1092,1]);
      assert(glove.state.rest>.9);
    }
    if(s===1123)eq([offer,q.row[hand].buttons[1]],[true,0]);
    if(s===again)eq([t.state.mode,q.row[hand].buttons[1]],['carrying',1]);
    faces??=collider(model);guard??=limits(model);
    const h=faces.support(q);
    eq(h.inside,0);assert(h.floor>=-1e-6&&h.cart>=-1e-6,tag);
    const error=Math.hypot(model.position.x-o.x,h.floor-o.y,model.position.z-o.z);
    assert(error<2e-6);maxError=Math.max(error,maxError);
    if(s===1083)base=model.position.clone();
    if(s>=1083){near(model.position.distanceTo(base),0,tag);near(h.floor,1,tag);}
    cart.observe(q);
    eq(faces.glove(glove.mesh,model.matrixWorld.clone().invert()),{hits:0,parts:{}},tag+' glove '+s);
    counts.draws++;
    const now=sample(q);
    if(s>release&&s<=last){
      const probe=sweep(q,faces,prior,now,8);
      eq(probe.contacts,[],tag+' between draws '+s);
      eq(snapshot(q).skin,cur.skin,tag+' restored bones '+s);
      counts.between+=probe.count;
      assert(prior.hand.p.distanceTo(now.hand.p)<=3.6/hz+1e-8,tag+' travel '+s);
    }
    prior=now;
  }});
  eq([cart.item,cart.glove],[[],[]]);eq(hash(rows),tape);
  eq(r,a,tag+' physical replay');eq([r.grabs,r.throws.map(t=>[t.step,t.speed]),r.result],[[994,again],[[release,0]],null]);
  eq(r.landings.map(([s,,y])=>[s,y]),[[1083,1]]);
  const noise=clatter(r);eq(noise,[[1095,'clatter',15.6,10.59]]);
  const was=measure(ref),now=measure(seen);
  eq([counts.draws,counts.between,different[0]],[90,140,1073]);
  assert(counts.active&&counts.restored&&different.every(s=>s>release&&s<was.back));
  assert(now.peak<was.peak&&now.back<was.back&&now.back<1083);
  if(key==='range')eq([was.peak,was.at,was.back,now.peak,now.at,now.back],
    hand==='left'?[309.435,1080,1088,113.537,1074,1080]:[253.466,1081,1088,67.32,1074,1077]);
  const result={tape,run:summary(r),complete:hash(r),scene:hash(seen.map(v=>v.fixed)),
    raw:hash(seen.map(v=>[v.s,v.raw])),before:hash(ref),after:hash(seen),
    guard,modes,offers,different,counts,was,now,maxError,miss:marks.miss.step,noise};
  console.log('Pull',tag,hash(result),JSON.stringify(result));return result;
}

async function controls(pool,old,g){
  // Keep every old drop, cart tip, pickup, swing, sprint and hold,
  // except the one moving tape explicitly replaced in pair().
  const group=[];
  for(const hand of hands){
    for(const [suite,names,get] of [
      ['regrip',routes.filter(k=>k!=='range'),trial],
      ['setdown',previous.filter(k=>k!=='early'),play]
    ])for(const key of names){
      const {rows}=get(key),tape=hash(rows);
      const run=async game=>{
        const poses=[];let high=null;
        const r=await game.run(pool,rows,{hand,mount:game.mount,observe(q){
          const glove=pool.hands.left,t=q.trial;
          assert(!t.state.withdraw,suite+' '+hand+' '+key+' at '+q.b.steps);
          poses.push([q.b.steps,t.mesh.matrixWorld.elements.slice(),glove.group.matrixWorld.elements.slice(),
            {...glove.state},t.state.mode,q.state.offer]);
          if(suite==='regrip'&&key==='wait'&&q.b.steps===1100){
            high=mm(glove.group.getWorldPosition(V()).distanceTo(V(...q.state.hand)));
            eq([high,q.b.holding,t.state.mode],[207.362,q.i,'carrying']);
          }
        }});
        eq(hash(rows),tape);clatter(r);
        return {r,high,poses:hash(poses)};
      };
      const a=await run(old),b=await run(g);eq(b,a,suite+' '+hand+' '+key);
      const line={hand,suite,key,tape,high:b.high,shown:b.poses,run:hash(summary(b.r)),full:hash(b.r)};
      console.log('Control',hand,suite,key,hash(line),JSON.stringify(line));group.push(line);
    }
  }
  eq(group.filter(x=>x.high!==null).length,2);
  console.log('Unchanged',group.length,hash(group));
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const part=process.argv[2]??'all';
  assert(['all','controls',...hands].includes(part));
  const pool=await prepare(),old=await before(),g=await copy();
  console.log('Probe',hash(g.identity),JSON.stringify(g.identity));
  const audit={};
  for(const hand of hands){
    if(part!=='all'&&part!==hand)continue;
    const a=audit[hand]={};
    for(const key of paths){
      a[key]=await pair(pool,old,g,hand,key);
      if(hand==='right'&&audit.left){
        const left=audit.left[key];
        for(const k of ['steps','frames','rules','grabs','throws','landings','result'])eq(a[key].run[k],left.run[k]);
        eq(a[key].offers,left.offers);
      }
    }
    console.log('Verified',hand,hash(a));
  }
  if(part==='all'||part==='controls')await controls(pool,old,g);
}
