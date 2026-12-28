// R807. Same controllers, session 19 through the report and Night 2.
// node --max-old-space-size=3900 tools/mug-retake.mjs left|right keep|short|cast edge|board
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {grip} from './lib/crosshand-live.mjs';
import {map,hz,per,hash,rules} from './lib/listener-walk.mjs';
import {tape} from './mug-relay.mjs';
import {experiment} from './mug-rest.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new Vector3(...a);
const mm=x=>+(1000*x).toFixed(3),snap=a=>a.map(x=>+x.toFixed(6));
const shelf=map.furn.find(o=>o.id==='kettle'),mugs=map.noise[30],again=362,letGo=424;
eq([hz,per,shelf.h,mugs.code],[60,15,.9,'N31']);
export function extend(hand,key,where){
  assert(['board','edge'].includes(where));
  const p=tape(hand,key,'both'),prefix=p.controls;
  const {next,work}=p,last=next.at(-1).row;
  eq(next.length,282);eq(last.n,1);
  for(const [i,{row}] of next.entries())eq(row.n,+(i!==0));
  // World-space offsets on the controller, not edits to the rig.
  // Only the route's starting coordinates and planned turn determine
  // this transform. Keep the same grip/ray offset and wrist rotation.
  const yaw=Math.atan2(map.start.x-mugs.x,map.start.y-mugs.y),c=Math.cos(yaw),s=Math.sin(yaw);
  const dest=where==='edge'?[0,.24,-.44]:[.15,.24,.22];
  const smooth=t=>t*t*(3-2*t),zero=[0,0,0],lift=[0,.26,0];
  function add(label,[x,y,z],closed=false,wrong=false){
    const row=structuredClone(last);
    const d=[c*x-s*z,y,s*x+c*z];
    row[work].pos=row[work].pos.map((v,i)=>v+d[i]);
    row[work].buttons[1]=+closed;
    row[hand].buttons[1]=+wrong;
    next.push({label,row});
  }
  function move(n,label,a,b,grab=false){
    for(let i=1;i<=n;i++)add(label,a.map((v,j)=>v+(b[j]-v)*smooth(i/n)),grab);
  }
  // Identical through the low release and all 60 following samples.
  // Lift the EMPTY glove clear, let it open, return and try each grip.
  move(24,'withdraw',zero,lift);
  move(30,'clear',lift,lift);
  move(24,'return',lift,zero);
  add('wrong',zero,false,true);add('ready',zero);
  eq(next.length,again);
  add('again',zero,true);
  move(25,'lift',zero,[0,.24,0],true);
  move(24,'across',[0,.24,0],dest,true);
  move(12,'settle',dest,dest,true);
  eq(next.length,letGo);
  add('drop',dest);
  move(hz,'wait',dest,dest);
  add('spent',dest,true);add('done',dest);
  eq(next.length,487);
  eq(hash([p.rows,p.post,next.slice(0,282)]),prefix);
  p.controls=hash([p.rows,p.post,next]);
  return Object.assign(p,{where,again,let:letGo,prefix});
}

// Read the displayed copy, including the actual broken instance.
export function visible(ctx){
  const {api,scene,game}=ctx,o=game.body.makers[30];
  const id=o.broken?'N31/broken':'N31',m=new Matrix4();
  const get=broken=>scene.getObjectByName('copies: mugs'+(broken?'_broken':'')+' crock');
  const on=get(o.broken),off=get(!o.broken);
  eq([api.copyAt('N31').shown,api.copyAt('N31/broken').shown],[!o.broken,o.broken]);
  eq([on.isInstancedMesh,on.count,off.isInstancedMesh,off.count],[true,1,true,1]);
  for(let p=on;p;p=p.parent)assert(p.visible,on.name);
  off.getMatrixAt(0,m);eq(m.determinant(),0);
  on.getMatrixAt(0,m);m.premultiply(on.matrixWorld);
  const at=api.copyAt(id).at.slice();
  assert(Math.abs(m.determinant()-1)<1e-5);
  assert(V().setFromMatrixPosition(m).distanceTo(V(...at))<4e-6);
  if(o.moved)assert(V(o.x,o.y,o.z).distanceTo(V(...at))<4e-6,'body vs draw '+ctx.k);
  return {mesh:on,m,at,broken:o.broken};
}

function watch(p,trial,each){
  const rows=[],path=[],first=[],failed=p.where==='edge'?0:shelf.h;
  let ground,held,last,hit,where,from;
  function inspect(ctx){
    const {serial,k,game,scene,hand,state:s,row,label}=ctx;
    const b=game.body.state,o=game.body.makers[30];
    if(serial===1){
      if(label!=='route'||k===p.stop)
        first.push([k,label,hand,game.session.state(),s.hands.heldAt,s.hands.curls,s.settings]);
      return;
    }
    if(k<209)return;
    const obj=visible(ctx),{at,broken}=obj;
    const locked=b.holding===30;
    const g=s.hands;
    const point=V(...grip(row[hand],hand)).applyMatrix4(scene.getObjectByName('xr rig').matrixWorld);
    assert(point.distanceTo(V(...g.left))<1e-6,'physical grip '+k);
    path.push([k,hand,point.toArray(),g.left,g.rightAt,b.x,b.z,b.yaw,b.pitch,b.torch,s.wish.grab]);
    eq([hand,s.wish.grab,o.moved],[p.work,!!row[hand].buttons[1],k>=212]);
    if(k<212)eq(at,[25.1,.9,39.5]);
    if(locked){
      eq([broken,o.air],[false,false]);
      // heldAt is the top of the displayed stack, not a tracked grip.
      assert(V(...at).distanceTo(V(...s.intent.held))<4e-6);
      assert(V(...at).distanceTo(V(...b.held))<4e-6);
      assert(V(...g.heldAt).distanceTo(V(at[0],at[1]+o.tall,at[2]))<4e-6);
      assert(Math.hypot(at[0]-point.x,at[2]-point.z)<1e-6,'slid '+k);
    }else eq(g.heldAt,null);
    if(k===212){
      held=at;
      eq(mm(point.y),1190);
      eq(mm(held[1]),trial?900:890);
      assert(Math.abs(held[0]-mugs.x)>.1&&Math.abs(held[2]-mugs.y)>.1);
    }
    if(k===221||trial&&k===p.let){
      eq([s.thrown.thing,s.thrown.speed],[30,0]);
      // Sample and draw apply the same stationary transform in
      // different orders. Allow round-off, not a changed release.
      assert(V(...s.thrown.foot).distanceTo(V(...last))<1e-9,'foot at release '+k);
      eq(o.air,!trial||k===p.let);
    }
    if(trial&&k>=212&&k<=p.again){
      eq([at,o.air,broken],[held,false,false],label+' '+k);
      if(k>=221&&k<p.again){
        eq([b.holding,b.offer,game.body.takeable(),game.things.drawn(30)],[-1,30,30,'where it landed']);
        if(k===361||k===360)eq(g.canTake,true);
      }
      if(k===335)eq(g.curls.left,[0,0]);
    }
    if(k===p.again)eq([b.holding,!!s.intent.grab],[trial?30:-1,trial]);
    if(trial&&k===p.let-1){
      from=at;
      eq(mm(from[1]),1130);
      if(p.where==='edge')assert(at[2]<shelf.y0-.11);
      else assert(at[2]>shelf.y0+.2&&at[2]<shelf.y1-.2);
    }
    if(broken){
      if(!hit){hit=k;where=at;}
      eq([o.air,b.holding,at,at[1],game.body.takeable(),b.offer],[false,-1,where,trial?failed:0,-1,-1]);
    }
    if(k===p.let&&trial||k===221&&!trial)ground=trial?failed:0;
    if(ground!=null){
      const n=k-(trial?p.let:221)+1;
      const [x,y,z]=trial?from:held;
      const falling=y-rules.hand.gravity*n*(n+1)/(2*hz*hz);
      assert(V(...at).distanceTo(V(x,Math.max(ground,falling),z))<4e-6,'fall '+k);
      eq([broken,o.air],[falling<=ground,falling>ground]);
    }
    const record=[k,label,b.holding,b.offer,o.air,broken,snap(at),snap(g.curls.left)];
    if(process.env.REST_TRACE==='1'&&([209,212,221,246,335,360,362,387,423,424,486].includes(k)||k===hit))
      console.log('Sample',trial,JSON.stringify(record));
    rows.push(record);last=at;
    each(ctx,trial,obj);
  }
  function finish(r){
    eq(rows.length,278);
    const [,,place,fall,land]=r.pickup;
    eq([place,fall,land],[221,hit,Math.ceil(hit/per)*per]);
    const log=[],cue=[];
    for(const [k,,,,,,,,told,sounds] of r.second){
      for(const e of told)if(e.type==='thrown')log.push([k,e.what,e.x,e.y]);
      for(const e of sounds)if(e.what==='landed')cue.push([k,e.thing,e.x,e.z]);
    }
    eq(cue,[[land,'N31',+where[0].toFixed(2),+where[2].toFixed(2)]]);
    eq(log,cue);
    eq(r.after.length,p.next.length);
    return {first:hash(first),path:hash(path),trace:hash(rows),low:snap(held),
      retake:rows.find(row=>row[0]===p.again)[2],from:from&&snap(from),hit,at:snap(where),cue,
      prefix:hash([r.after.slice(0,212),r.second.filter(([k])=>k<212)]),restart:r.restart};
  }
  return {inspect,finish};
}

export async function compare(f,hand,key,where,each=()=>{}){
  const p=extend(hand,key,where);
  if(hand==='left'&&key==='keep')eq(p.prefix,'128afc830e9cb397dc5e7b64cff0cffd2ea14886742e1f9bff2a3c0b46eeccd9');
  const pair=[];
  for(const trial of [true,false]){
    const q={...p,support:trial},a=watch(q,trial,each);
    const r=await f.visit(trial?f.changed:f.stock,q,a.inspect);
    const result=a.finish(r);
    const {run,title,report,writes,stop,flight,impact,controls}=r;
    pair.push({run,title,report,writes,stop,flight,impact,controls,...result});
    if(process.env.REST_TRACE==='1')console.log('Side',trial,JSON.stringify(pair.at(-1)));
  }
  const [trial,game]=pair;
  for(const k of ['run','title','report','writes','stop','flight','impact','controls','first','path','prefix'])
    eq(trial[k],game[k],k);
  if(hand==='left'&&key==='keep')eq(game.run,'c694398402d85d8156b4a00ec0f8144039db23214d9865b5ce9f78216e81e23f');
  assert.notEqual(game.trace,trial.trace);
  return {hand,work:p.work,key,where,prefix:p.prefix,game,trial,pair:hash(pair)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,3);
  const r=await compare(await experiment(),...args);
  console.log('Paired',JSON.stringify(r));
}
