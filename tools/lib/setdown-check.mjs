// R748. Replay with and without a cart top. No browser, no headset,
// no actor placement, and no injection of a throw or a rules event.
// node tools/lib/setdown-check.mjs [left|right|surface]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {copy,fallen} from './setdown-copy.mjs';
import {cartSurface} from './setdown-deck.mjs';
import {paths,play,extra} from './setdown-input.mjs';
import {prepare,run} from './caddy-route.mjs';
import {summary,shape} from './caddy-check.mjs';
import {centre} from './caddy-object.mjs';
import {collider,cartSamples} from './caddy-contact.mjs';
import {hash,hz,per,map,nav,sim} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const close=(a,b,why='')=>assert(a.length===b.length&&a.every((x,j)=>Math.abs(x-b[j])<2e-6),
  why+' '+a+' vs '+b);
const point=m=>[m.x,m.y,m.z];
const V=(...a)=>new T.Vector3(...a);
const when=s=>Math.ceil(s/per)*per;
const changes=['over','retry',...extra],rim=['edge','side','short'];
const landed=r=>r.beats.flatMap(b=>b.sounds.filter(s=>s.thing==='N12'&&s.what==='landed')
  .map(s=>[b.step,s.kind,s.x,s.z]));
const alerts=r=>r.beats.flatMap(b=>b.told.filter(s=>s.what==='N12').map(s=>[b.step,s.type]));
const plate={
  // Grab steps, then [release, first support / offer, height, sound].
  over:[[994],[1012,1012,1,1020]],
  retry:[[994,1061],[1012,1012,1,1020]],
  quick:[[994,1013],[1012,1012,1,1020]],
  twice:[[994,1013],[1012,1012,1,1020],[1014,1014,1,1020]],
  tilt:[[994,1052],[1012,1012,.7,1020]],
  nudge:[[994],[1072,1072,1,1080]],
  high:[[994],[1072,1083,1,1095]],
  highSide:[[994],[1072,1089,.7,1095]],
  early:[[994,1100],[1072,1083,1,1095]],
  side:[[994],[1072,1099,0,1110]],
  edge:[[994],[1072,1099,0,1110]],
  short:[[1006],[1084,1111,0,1125]]
};
// Standalone intersection cases, NOT player runs. Test the intersection
// itself, especially where the end of the step is on the other side of
// the rim. Use a separate marker and contact for the stale-token tests.
export function surfaces(){
  const d=cartSurface(map,fallen,1e-6),i=nav.noise.findIndex(x=>x.code==='N12');
  const m={i,code:'N12',x:15.6,y:0,z:10.55,moved:false};
  const up={nmDone:{[i]:0}},hit={nmDone:{[i]:.01}};
  const a=d.surface(m,up),b=d.surface(m,hit);
  close(Object.values(a),[15,16.2,10.2,10.9,1]);close(Object.values(b),[15,16.2,10.2,11.2,.7]);
  eq(d.surface({code:'N11',i:i-1},hit),null);
  const tests=[];
  const check=(s,start,end,expected)=>{
    const [x,y,z]=end,p={x,y,z};
    eq(d.land(s,...start,p),!!expected);close(point(p),expected??end);
    tests.push([start,end,point(p),!!expected]);
  };
  for(const s of [a,b]){
    const {x0,x1,z0,z1,y}=s,x=(x0+x1)/2,z=(z0+z1)/2;
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const u=dx<0?x0:dx>0?x1:x,v=dz<0?z0:dz>0?z1:z;
      const at=(r,t)=>[u+dx*r,y+t,v+dz*r];
      check(s,at(-.03,.1),at(.01,-.1),at(-.01,0));
      check(s,at(.03,.1),at(-.01,-.1),null);
      check(s,at(0,0),at(.01,-.01),at(0,0));
      check(s,at(.0001,0),at(.0001,-.01),null);
    }
    check(s,[x,y-.1,z],[x,y+.1,z],null);
    check(s,[x,y-.1,z],[x,y-.2,z],null);
    check(s,[x,y,z],[x,y,z],null);
    check(s,[x,y+.1,z],[x,y,z],[x,y,z]);
    check(null,[x,y+.1,z],[x,y-.1,z],null);
  }
  const drop=()=>({i,x:15.59,y:.38,z:10.69,vx:0,vy:0,vz:0});
  for(const action of ['clear','no hand','outside','wrong item','tipped','floor','done']){
    const p=drop();
    d.take(action==='floor'?{...m,moved:true}:m,up);d.grip(point(p));
    if(action==='clear')d.clear();
    if(action==='no hand')d.grip(null);
    if(action==='outside')d.grip([15.59,.38,11]);
    if(action==='wrong item')p.i++;
    d.letGo(m,action==='tipped'?hit:up,p);
    if(action==='done'){
      close(point(p),[15.6,1,10.55]);
      const next=drop();d.letGo(m,up,next);eq(next,drop());
    }else eq(p,{...drop(),i:p.i});
    tests.push([action,p]);
  }
  console.log('Surface',tests.length,hash(tests));
}

function cues(r,k){
  const actual=landed(r),told=alerts(r);
  const expected=r.landings.map(([s,x,,z])=>[when(s),'clatter',+x.toFixed(2),+z.toFixed(2)]);
  eq(actual,expected,k+' clatter');eq(told.filter(t=>t[1]==='thrown'),expected.map(t=>[t[0],'thrown']));
  eq(r.throws.length,r.landings.length);
  const bump=['side','tilt','highSide','fallen','dash','both','tileside'].includes(k);
  eq(told.filter(t=>t[1]!=='thrown'),bump?[[885,'bump']]:[]);
  eq(r.beats.flatMap(b=>b.sounds.filter(s=>s.thing==='N12'&&s.what!=='landed')
    .map(s=>[b.step,s.what,s.kind])),bump?[[885,'knocked','clatter']]:[]);
  const beat=n=>r.beats.find(b=>b.step===n);
  if(plate[k]){
    const [grabs,...contacts]=plate[k];eq(r.grabs,grabs,k);
    eq(r.throws.map((t,j)=>[t.step,r.landings[j][0],r.landings[j][2],actual[j][0]]),contacts,k);
    for(const t of r.throws){eq(t.speed,0);close(t.dir,[0,-1,0]);close(t.foot,t.anchor);}
  }
  if(k==='drop')eq([r.throws[0].step,r.throws[0].speed,r.landings[0][0],actual[0][0]],[990,0,1018,1020]);
  if(['keep','both'].includes(k))assert(r.beats.filter(b=>b.awake).every(b=>b.mode==='patrol'));
  if(['upright','fallen','sprint','dash','tile','tileside'].includes(k)){
    const [step,x,y,z]=r.landings[0],b=beat(3420);
    eq([r.throws[0].step,step,y,actual[0][0],b.mode,b.t,b.player,b.last,sim.nodeAt(x,z)],
      [3369,3410,0,3420,'hunt',57,false,2219,2219]);
    if(['dash','sprint'].includes(k))eq([beat(3435).player,r.result.caughtBy,r.result.endT],[true,'listener',58]);
    else{
      for(let s=3480;s<4080;s+=per)eq([beat(s).mode,beat(s).player],['search',false]);
      eq([beat(4080).mode,beat(4080).t,r.grabs,r.result],['patrol',68,[3160,4682],null]);
    }
  }
  return {actual,told};
}

// Track the real prompt at every fixed step; the two hand readers get
// checked at every actual draw, never by resampling the older tapes.
function watch(k,hand,trial){
  const body=[],offers=[],jumps=[],postures=[],flights=[],modes=[],p=plate[k];
  let before,faces,geometry,rest=0,held=0,free=0,air=0,disagreements=0,peak=0;
  const overlap=cartSamples();
  const tag=hand+' '+k;
  function each(q){
    const {b,i,o,body:player}=q;
    if(o.air){eq([b.offer,player.takeable(),b.holding],[-1,-1,-1],tag);flights.push(b.steps);}
    if(p&&b.steps>=p[1][0]&&b.holding<0){
      const yes=!o.air;
      eq([b.offer,player.takeable(),b.prompt.includes('pick up spray bottles')],[yes?i:-1,yes?i:-1,yes],tag);
      if(yes)body.push(b.steps);
    }
  }
  function observe(q){
    const {b,i,trial:t,state,o,hands,down}=q;
    const s=b.steps,inHand=b.holding===i;
    eq([hands.offered(),state.canTake],[state.offer,state.offer===i],tag+' '+s);
    if(o.air){eq(state.offer,-1);air++;}
    if(inHand){eq(state.offer,-1);held++;}
    if(p&&s>=p[1][0]&&!inHand&&!o.air){
      eq([state.offer,hands.offered(),b.offer],[i,i,i],tag+' '+s);
      offers.push(s);
    }
    if(!trial)return;
    const {mesh,state:fit}=t,glove=q.pool.hands.left;
    eq(fit.raw,state.hand);eq(glove.group.parent.scale.x,hand==='left'?1:-1);
    geometry??=hash(shape(mesh));
    faces??=collider(mesh);
    const gap=faces.support(q);
    eq([mesh.visible,gap.inside],[true,0],tag+' '+s);
    assert(gap.floor>=-1e-6&&gap.cart>=-1e-6,tag+' '+s+' '+JSON.stringify(gap));
    eq(faces.glove(glove.mesh,mesh.matrixWorld.clone().invert()),{hits:0,parts:{}},tag+' glove '+s);
    overlap.observe(q);
    if(modes.at(-1)?.[1]!==fit.mode)modes.push([s,fit.mode]);
    const {position:v,quaternion:turn}=mesh;
    if(o.moved&&!inHand){
      // The local origin is not the foot of a fallen carrier. Project
      // the centre of its .30 m slot for x,z and read the lowest vertex.
      const mid=V(0,centre/2,0).applyQuaternion(turn).add(v);
      const distance=Math.hypot(mid.x-o.x,gap.floor-o.y,mid.z-o.z);
      assert(Number.isFinite(distance));peak=Math.max(peak,distance);free++;
      if(distance>=2e-6)disagreements++;
      if(!o.air&&o.y>0){
        rest++;eq([o.broken,fit.mode,down.visible],[false,'on deck',o.y<1]);
        close([o.y],[gap.top],tag+' deck');
        eq([!!o.restSide,q.things.drawn(i)==='fallen'],[k==='tilt',k==='tilt']);
      }
    }
    if(p&&before&&s===before.s+1){
      const taken=!before.inHand&&inHand,released=before.inHand&&!inHand;
      if(released||taken||before.air&&!o.air){
        const d=v.distanceTo(before.v),angle=turn.angleTo(before.turn);
        jumps.push([s,taken?'take':released?'let go':'land',round(d),round(angle)]);
        if(released&&!o.air||taken&&k!=='early'||taken&&s===994){
          assert(d<2e-6&&angle<2e-6,tag+' '+s+' '+d+' '+angle);
        }
        if(taken)eq(before.offer,i,tag+' '+s);
        if(released&&rim.includes(k))assert(o.air&&gap.cart>0);
      }
    }
    if(p&&s>=p[1][0]-1&&[...p.slice(1).flatMap(([start,end])=>[start-1,start,end]),...p[0]].includes(s))
      postures.push([s,...point(o).map(round),round(gap.floor),o.air,b.offer,state.offer,inHand]);
    before={s,inHand,v:v.clone(),turn:turn.clone(),air:o.air,offer:state.offer};
  }
  function result(r){
    const first=r.landings.map(([s],j)=>{
      const start=r.throws[j].step;
      if(!p)return null;
      const x=body.find(step=>step>=start),y=offers.find(step=>step>=start);
      eq([x,y],[s,s],tag+' first offer');
      return [x,y];
    });
    if(trial){
      eq([disagreements,overlap.glove,overlap.item],[0,[],[]],tag);
      if(changes.includes(k))assert(rest>0,tag);
      if(k==='early'){
        // Report this defect separately. The high stationary re-grip,
        // not the landing, still pulls the item up to the tracked palm.
        eq(jumps.at(-1),[1100,'take',.204142,0]);
      }
    }
    return {first,air,flight:flights.length,held,free,rest,disagreements,peak,geometry,modes,jumps,postures};
  }
  return {each,observe,result};
}

async function check(pool,test,hand,k){
  const {rows}=play(k),recording=hash(rows),control=watch(k,hand,false),probe=watch(k,hand,true);
  const a=await run(pool,rows,{hand,...control}),old=control.result(a);
  const r=await test.run(pool,rows,{hand,mount:test.mount,...probe}),now=probe.result(r);
  eq(hash(rows),recording);eq([r.inputs,r.frames,r.steps,r.seed,hz,per],[a.inputs,a.frames,a.steps,1,60,15]);
  const changed=changes.includes(k);
  if(!changed)eq(hash(r),hash(a),hand+' '+k+' changed');
  else{
    assert.notEqual(r.body,a.body);assert.notEqual(r.rules,a.rules);
    eq([a.result,r.result],[null,null]);
    eq(a.throws[0].step,r.throws[0].step);
    for(const f of ['speed','anchor','foot','from','dir'])eq(a.throws[0][f],r.throws[0][f]);
    // The throw cue has moved, never the path to the cart or the hunt.
    const omitCue=b=>({...b,sounds:b.sounds.filter(s=>s.thing!=='N12'),told:b.told.filter(e=>e.what!=='N12')});
    eq(hash(r.beats.map(omitCue)),hash(a.beats.map(omitCue)),k+' other events');
    if(['over','retry','quick','twice'].includes(k)){
      eq([old.first,old.flight,landed(a)[0][0]],[[[1033,1033]],21,1035]);
      eq([now.first[0],now.flight],[[1012,1012],0]);
    }
  }
  const sound=cues(r,k),ref=summary(a);
  return {changed,previous:hash(ref),before:changed?{first:old.first,landing:ref.landings,cues:landed(a),grabs:a.grabs}:null,
    run:summary(r),...sound,...now};
}

export async function verify(pool,game,hand){
  const out={},total={steps:0,updates:0,frames:0,held:0,air:0,free:0,rest:0};
  for(const k of paths){
    const a=out[k]=await check(pool,game,hand,k);
    for(const f of Object.keys(total))total[f]+=a.run[f]??a[f];
    console.log('Contact',hand,k,hash(a),JSON.stringify(a));
  }
  eq(paths.filter(k=>!out[k].changed).length,15);
  // The walking bump at 871 shifts the entire fallen route one stride
  // to the right. Compare matching releases, not the two different starts.
  for(const [standing,rush,low] of [['upright','sprint','tile'],['fallen','dash','tileside']]){
    const a=out[standing];
    for(const k of [rush,low]){
      eq(out[k].run.throws,a.run.throws);
      eq(out[k].run.landings,a.run.landings);
      eq(out[k].actual,a.actual);
    }
    eq(out[low].run.rules,a.run.rules);
  }
  assert.notEqual(out.upright.run.throws[0].anchor[0],out.fallen.run.throws[0].anchor[0]);
  const digest=hash({hand,identity:game.identity,assets:pool.assets,out,total});
  console.log('Verified',hand,digest,JSON.stringify(total));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length<=1);
  if(args[0]==='surface')surfaces();
  else{
    const pool=await prepare(),game=await copy();
    console.log('Trial',hash(game.identity),JSON.stringify(game.identity));
    for(const key of args.length?args:['left','right']){
      assert(['left','right'].includes(key));await verify(pool,game,key);
    }
  }
}
