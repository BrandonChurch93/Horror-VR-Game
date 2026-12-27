// R752. Only the released glove may differ. Replay each physical
// controller tape from the title with the R751 drawing, then with
// the new drawing. Compare the other scene objects on every draw.
// node tools/lib/castoff-check.mjs left|right|controls
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import {prepare} from './caddy-route.mjs';
import {snapshot} from './caddy-check.mjs';
import {cartSamples} from './caddy-contact.mjs';
import {handReach} from '../../src/xr/numbers.js';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {clatter} from './unhook-check.mjs';
import {tape,mm} from './drawbar-check.mjs';
import {measure} from './drawbar-contact.mjs';
import {copy as before,rate} from './drawbar-copy.mjs';
import {copy} from './castoff-copy.mjs';
import {swing,arcs,flight} from './castoff-input.mjs';

const eq=assert.deepStrictEqual;
const near=(a,b)=>assert(Math.abs(a-b)<2e-6,a+' vs '+b);
const edge=(list,s,x)=>{if(!list.length||list.at(-1)[1]!==x)list.push([s,x]);};
const V=(...v)=>new Vector3(...v);
function read(q){
  const {b,trial:t,state,body,o,pool,hands}=q,g=pool.hands.left;
  const {scene,instances,skin}=snapshot(q),wrist=g.group.getWorldPosition(V()),raw=V(...state.hand);
  // Check both controller spaces, the other glove, all the actors,
  // item slots, the sliding rod, the carrier, reach and finger inputs.
  const fixed=hash([scene,instances,state.hand,t.state.raw,body.seat(),hands.offered(),state.canTake,
    state.offer,b.holding,o.air,o.x,o.y,o.z,o.broken,t.mesh.visible,t.mesh.matrixWorld.elements,
    t.rod.visible,t.rod.matrixWorld.elements,t.state.riser,g.group.quaternion.toArray(),
    g.state.index,g.state.rest]);
  return {s:b.steps,mode:t.state.mode,skin,fixed,thumb:g.state.thumb,raw,wrist,gap:wrist.distanceTo(raw)};
}
function drift(list){
  let max=-1,at,back=list[0].s,travel=0,prior;
  for(const {wrist,gap,s} of list){
    if(gap>max){max=gap;at=s;}
    if(gap>1e-7)back=s+1;
    if(prior)travel=Math.max(travel,prior.distanceTo(wrist));
    prior=wrist;
  }
  return {peak:mm(max),at,back,travel:mm(travel),gaps:list.map(p=>mm(p.gap))};
}

export async function compare(pool,old,g,hand,rows,release,shift=0,observe){
  const prior=[],input=hash(rows),draws=[],modes=[],offers=[],changed=[],samples=[],original=[];
  const a=await old.run(pool,rows,{hand,mount:old.mount,observe:q=>prior.push(read(q))});
  eq(hash(rows),input);
  const cart=cartSamples(),first=1071+shift,join=1100+shift,land=release+flight,last=land+1;
  const fresh=new Set([first,1083+shift,join,release-1,release,release+2,release+3,release+6,land]);
  const counts={draws:0,between:0,fresh:0,hits:0};
  let probe,prev,witness,open=0,error=0,crown,path,aligned;
  const r=await g.run(pool,rows,{hand,mount:g.mount,observe(q){
    const {b,i,o,trial:t,state,body,hands}=q,s=b.steps,p=read(q),ref=prior[q.frames],tag=hand+' '+s;
    const u=t.state.release;
    eq(p.fixed,ref.fixed,tag+' scene, carrier and input');draws.push(p.fixed);
    if(!u)eq([p.skin,p.mode],[ref.skin,ref.mode],tag+' outside release');
    else{
      assert(s>release&&s<land&&o.air&&b.holding<0&&!t.state.riser,tag);
      eq(ref.mode,'over ring');near(u.offset,p.gap);
      path??=u.path;crown??=u.crown;
      eq(path,u.path);assert(u.open>=open&&u.open<=1);open=u.open;
      near(p.thumb,1-open);
      if(u.free){aligned??=s;eq([u.open,p.mode],[1,'tracked']);near(p.gap,0);}
      if(aligned)assert(u.free);
      assert.notEqual(p.skin,ref.skin);changed.push(s);
    }
    if(s<first||s>last)return;
    if(s===first)probe=measure(q);
    const d=Math.hypot(p.raw.x-o.x,p.raw.z-o.z),span=handReach(o.take,rules.hand.use);
    eq(span,.35);
    const ok=b.holding<0&&!o.air&&body.takeable()===i&&d<=span;
    eq([hands.offered(),state.offer===i,state.canTake],[ok?i:-1,ok,ok],tag+' physical reach');
    edge(offers,s,ok);edge(modes,s,p.mode);
    eq([state.hand,t.mesh.visible,pool.hands.left.group.parent.scale.x],[t.state.raw,true,hand==='left'?1:-1]);
    const cur=probe.draw(q,fresh.has(s));cart.observe(q);
    eq(cur.contact,{hits:0,parts:{}},tag+' fingers');counts.draws++;counts.fresh+=+fresh.has(s);
    counts.hits+=cur.contact.hits;
    error=Math.max(error,Math.hypot(t.mesh.position.x-o.x,cur.deck-o.y,t.mesh.position.z-o.z));
    if(prev){
      const mid=probe.between(q,prev,cur,16);eq(mid.contacts,[],tag+' sweep');
      counts.between+=mid.count;eq(snapshot(q).skin,p.skin,tag+' redraw after sweep');
      if(s>=release)assert(prev.pose.hand.p.distanceTo(cur.pose.hand.p)<=rate+1e-8,tag+' wrist budget');
    }
    if(s===join){
      witness=probe.witness(q);
      eq([b.holding,p.mode,mm(p.gap),mm(cur.d)],[i,'carrying',36.401,204.142]);
    }
    if(s===release)eq([p.mode,cur.d,p.thumb,u],['over ring',0,1,null]);
    if(s>=release&&s<=land){
      eq(o.air,s<land);eq(b.holding,-1);eq(cur.d,0);
      original.push(ref);samples.push(p);
      // The rendered instance matrix is float32. Compare its lowest
      // vertex with the actual one-metre stop, never round the physics.
      if(s===land){near(cur.deck,o.y);eq([o.y,p.mode,mm(p.gap)],[1,'on deck',0]);}
    }
    prev=cur;observe?.(q,p,ref);
  }});
  eq(r,a,hand+' physics, inputs, draws, sounds and ending');eq(input,hash(rows));
  eq(draws.length,prior.length);eq([cart.item,cart.glove],[[],[]]);
  eq([counts.draws,counts.between,counts.fresh],[last-first+1,(last-first)*15,fresh.size]);
  assert(witness&&error<2e-6&&crown>release&&aligned>crown);
  eq(changed[0],release+1);eq(changed.at(-1)-release,changed.length);
  const was=drift(original),now=drift(samples);
  eq(samples.length,flight+1);eq(aligned,now.back);
  assert(now.peak<was.peak&&now.back<was.back&&now.travel<=mm(rate));
  eq(r.grabs,[994+shift,join]);eq(r.throws.map(v=>v.step),[1072+shift,release]);
  eq(r.landings.map(([s,,y])=>[s,y]),[[1083+shift,1],[land,1]]);
  const noise=clatter(r),launch=r.throws[1];
  eq([r.throws[0].speed,launch.thing,launch.anchor],[0,11,launch.foot]);
  near(launch.speed,Math.hypot(...launch.dir));eq(noise.length,2);
  const record={hand,input,physics:hash(r),fixed:hash(draws),pair:hash([original,samples]),
    first,release,land,last,noise,modes,offers,path,crown,was,now,changed:changed.length,
    speed:launch.speed,landing:r.landings[1],thumb:samples.slice(0,6).map(p=>+p.thumb.toFixed(6)),
    counts,coverage:probe.coverage,witness:hash(witness),error};
  return {record,r};
}
async function check(pool,old,g,hand,key){
  const {record:v,r}=await compare(pool,old,g,hand,swing(key),1140);
  eq([r.result,v.noise.map(q=>q[0])],[null,[1095,1170]]);
  if(key==='swing'){
    const palm=hand==='right';
    eq([v.path,v.was.peak,v.was.at,v.was.back,v.now.back,v.thumb.slice(0,4)],
      [palm?'palm':'thumb',palm?139.395:84.516,1147,1156,palm?1146:1145,[1,1,.545455,0]]);
    near(v.speed,1.103119084351865);
    eq(v.noise[1],[1170,'clatter',16.1,10.71]);
  }
  console.log('Arc',hand,key,hash(v),JSON.stringify(v));return v;
}
async function controls(pool,old,g){
  const log=[];
  for(const hand of ['left','right'])for(const key of ['range','fast','slant','pause','before','ceiling','rise','brief','reverse']){
    const {rows}=tape(key),input=hash(rows);
    async function pass(game){
      const poses=[],miss=[];
      const r=await game.run(pool,rows,{hand,mount:game.mount,observe(q){
        const {trial:t,b,state,o,i}=q,p=read(q);
        assert(!t.state.release);poses.push([p.fixed,p.mode,p.skin]);
        if(key==='range'&&[1086,1093,1123,1132].includes(b.steps)){
          const dist=mm(Math.hypot(p.raw.x-o.x,p.raw.z-o.z));
          miss.push([b.steps,state.offer===i,b.holding===i,q.row[hand].buttons[1],dist]);
        }
      }});
      eq(hash(rows),input);
      if(key==='range'){
        eq(miss[0],[1086,false,false,1,351]);
        eq(miss.slice(1).map(a=>a.slice(0,4)),[[1093,true,false,1],[1123,true,false,0],[1132,false,true,1]]);
        eq(r.grabs,[994,1132]);
      }
      return [hash(r),hash(poses),miss];
    }
    const a=await pass(old),b=await pass(g);eq(b,a,hand+' '+key);log.push([hand,key,input,...a]);
    console.log('Control',hand,key,hash(a),JSON.stringify(a[2]));
  }
  console.log('Unchanged',log.length,hash(log));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await prepare(),old=await before(),g=await copy(),hand=process.argv[2];
  eq([hz,per,mm(rate)],[60,15,60]);console.log('Trial',hash(g.identity));
  if(hand==='controls')await controls(pool,old,g);
  else{
    assert(['left','right'].includes(hand));
    const log={};
    for(const key of arcs)log[key]=await check(pool,old,g,hand,key);
    console.log('Verified',hand,arcs.length,hash(log));
  }
}
