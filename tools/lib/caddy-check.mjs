// R746. Pairs of nights, starting at the title. Compare the model
// with the installed boxes, not with a second copy of the trial.
// node tools/lib/caddy-check.mjs [left|right|deck]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {prepare,run,pair} from './caddy-route.mjs';
import {journey} from './caddy-input.mjs';
import {mount,centre} from './caddy-object.mjs';
import {collider,cartSamples} from './caddy-contact.mjs';
import {hash,sha,hz,per,sim} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const V=(...a)=>new T.Vector3(...a);
const M=(obj,i)=>{const m=new T.Matrix4();obj.getMatrixAt(i,m);return m;};
const point=(a,b)=>assert(V(...a).distanceTo(V(...b))<2e-6,a+' differs from '+b);
const bytes=a=>sha(Buffer.from(a.buffer,a.byteOffset,a.byteLength));
const hidden=new T.Matrix4().makeScale(0,0,0);
export const options={
  upright:{},fallen:{fallen:true},sprint:{rush:true},dash:{fallen:true,rush:true},
  keep:{hold:true},both:{hold:true,fallen:true},drop:{saved:'cart'},still:{saved:'cart-held',hold:true},
};
export function tape(k){
  const v=options[k];assert(v);
  return v.saved?{rows:pair[v.saved],marks:{}}:journey(v);
}
// These are the vertex buffers in the mounted mesh. The diagnostics
// use these same positions and colours, not separate close-up models.
export function shape(mesh){
  const {attributes:{position:p,normal:n,color:c},index:i}=mesh.geometry;
  eq([p.count,n.count,c.count,i.count/3],[12478,12478,12478,9136]);
  for(const a of [p,n,c,i])assert(a.array.every(Number.isFinite));
  const pieces=[...new Set(mesh.userData.parts.map(s=>s.piece))];
  eq(pieces,['shoe','spine','grip',...['wash','wax'].flatMap(a=>
    ['body','decal','cap','pump','trigger'].map(b=>a+' '+b))]);
  return {vertices:p.count,triangles:i.count/3,pieces,buffers:[p,n,c,i].map(a=>bytes(a.array))};
}
// Hash the rest of the draw, including the other 32 slots, the
// controller transforms, the flashlight glove and every stand-in part.
// The only exclusions are the two replaced matrices and the glove
// below its grip (which is checked separately after removal).
export function snapshot(q){
  const {b,box,held,things,actors,up,down,pool:{hands:{left,right}},i}=q;
  const m=M(box,i),h=M(held,0),incoming=box.instanceMatrix.array.slice();
  incoming.fill(0,16*i,16*i+16);
  const pose=o=>[o.visible,o.layers.mask,...o.matrixWorld.elements];
  const actor=[];actors.group.traverse(o=>actor.push(pose(o)));
  const skin=g=>[pose(g.group),...g.mesh.skeleton.bones.map(pose),{...g.state}];
  const scene=hash([b.steps,box.count,held.count,bytes(incoming),bytes(box.instanceColor.array),
    bytes(held.instanceColor.array),pose(box),pose(held),pose(up),pose(down),up.userData.shown,
    pose(left.group.parent),pose(right.group.parent),skin(right),actor,things.hand(),
    bytes(things.boxes.all.instanceMatrix.array)]);
  return {scene,instances:[m.toArray(),h.toArray()],skin:hash(skin(left))};
}

function events(r,k){
  const {saved,fallen=false,rush=false,hold=false}=options[k];
  eq([hz,per,r.seed],[60,15,1]);
  const beat=n=>{const v=r.beats.find(x=>x.step===n);assert(v,'missing beat '+n);return v;};
  const history=r.beats.flatMap(b=>b.sounds.filter(s=>s.thing==='N12').map(s=>[b.step,s.what,s.kind]));
  const told=r.beats.flatMap(b=>b.told.filter(s=>s.what==='N12').map(s=>[b.step,s.type]));
  const expected=fallen?[[885,'knocked','clatter']]:[],rules=fallen?[[885,'bump']]:[];
  if(!hold){
    const when=saved?1020:3420;
    expected.push([when,'landed','clatter']);rules.push([when,'thrown']);
    eq([r.throws.length,r.landings.length],[1,1]);
    const [t]=r.throws,[at,x,y,z]=r.landings[0];
    eq([t.thing,t.step,at,y],[11,saved?990:3369,saved?1018:3410,0]);
    point(t.anchor,t.foot);point(t.from,[t.foot[0],t.foot[1]+centre,t.foot[2]]);
    const noise=beat(when).sounds.find(s=>s.thing==='N12'&&s.what==='landed');
    eq([noise.x,noise.z],[+x.toFixed(2),+z.toFixed(2)]);
    if(saved){eq(t.speed,0);point(t.dir,[0,-1,0]);}
    else{
      point(t.dir,[6,1.8,0]);assert(Math.abs(t.speed-Math.hypot(6,1.8))<1e-9);
      point([x,y,z],[21.36+(fallen?1/30:0),0,11.745]);
      const h=beat(3420);
      eq([h.t,h.mode,h.player,h.last],[57,'hunt',false,2219]);
      // The fine sight grid (nav.res) is not the movement graph. Use
      // the actual graph lookup on both sides of the cue rounding.
      eq([sim.nodeAt(x,z),sim.nodeAt(noise.x,noise.z)],[h.last,h.last]);
    }
  }else eq([r.throws,r.landings],[[],[]]);
  eq(history,expected);eq(told,rules);
  eq(r.grabs,saved?[958]:hold||rush?[3160]:[3160,4682]);
  eq([r.steps,r.frames],saved?[1065,131]:rush?[3481,512]:hold?[4385,604]:[4729,943]);
  if(!saved){
    eq([beat(3000).mode,beat(3405).mode],['patrol','patrol']);
    if(hold)assert(r.beats.filter(b=>b.awake).every(b=>b.mode==='patrol'));
    else if(rush){
      eq([beat(3435).mode,beat(3435).player,beat(3435).t],['hunt',true,57.25]);
      eq([r.result.caughtBy,r.result.endT,r.result.bumps],['listener',58,+fallen]);
      assert(beat(3480).told.some(e=>e.type==='caught'&&e.who==='listener'));
    }else{
      eq([beat(3435).player,beat(3465).mode],[false,'hunt']);
      for(let j=3480;j<4080;j+=per)eq([beat(j).mode,beat(j).player],['search',false]);
      eq(beat(4080).mode,'patrol');
      assert(beat(4080).told.some(e=>e.type==='giveup'&&e.who==='listener'));
    }
  }
  if(!rush)eq(r.result,null);
  return {history,told};
}
export function summary(r){
  const {inputs,body,rules,display,final,frames,steps,grabs,throws,landings,result}=r;
  return {inputs,body,rules,display,final,frames,steps,updates:r.beats.length,grabs,throws,landings,result};
}

export async function check(pool,hand,k){
  const {rows,marks}=tape(k),{saved,fallen=false,rush,hold}=options[k],before=hash(rows);
  const stock=[],ref=await run(pool,rows,{hand,observe:q=>stock.push(snapshot(q))});
  const sound=events(ref,k);
  let trial,contacts,geometry,frames=0,flying=0,inHand=0,maxAnchor=0,low=Infinity,deck=Infinity;
  const crossed=[],buried=[],positions=[],shapes=[],up=pool.up;
  let geometryFreed=0,materialFreed=0,removed=0,last,previous;
  function attach(setup){
    const old=setup.things.group.children.slice();
    trial=mount(setup);
    const {mesh}=trial;
    geometry=shape(mesh);contacts=collider(mesh);eq(contacts.nonzero,geometry.triangles);
    mesh.geometry.addEventListener('dispose',()=>geometryFreed++);
    mesh.material.addEventListener('dispose',()=>materialFreed++);
    return {...trial,remove(){
      trial.remove();trial.remove();
      eq([geometryFreed,materialFreed,mesh.parent],[1,1,null]);
      const current=setup.things.group.children;
      assert(current.length===old.length&&current.every((c,j)=>c===old[j]));
      setup.scene.updateMatrixWorld(true);
      if(frames)eq(snapshot(setup),stock[frames-1],'last draw did not restore on '+k);
      removed++;
    }};
  }
  function observe(q){
    const {b,o,i,state,box,held,down,things,pool:{hands:{left:g}}}=q,{mesh}=trial;
    const s=b.steps,original=stock[frames++],inFist=b.holding===i;
    const kind=o.air?'flying':things.drawn(i);
    if(kind!==last){shapes.push([s,kind]);last=kind;}
    eq([box.count,held.count,box.visible,mesh.visible,held.visible],[33,1,true,true,inFist]);
    eq([up.userData.shown,!!(up.layers.mask&1),down.visible],
      [!down.visible,!down.visible,fallen&&s>=885]);
    eq(mesh.parent===things.group,true);
    eq(g.group.parent.scale.x,hand==='left'?1:-1);
    const current=snapshot(q);eq(current.scene,original.scene,'other draw changed at '+s);
    eq(current.instances[0],hidden.toArray());
    eq(current.instances[1],inFist?hidden.toArray():original.instances[1]);
    const [world,palm]=original.instances.map(m=>new T.Matrix4().fromArray(m));
    eq([world.determinant()!==0,palm.determinant()!==0&&held.visible],[!inFist,inFist]);
    const centreHere=V(0,centre,0).applyMatrix4(mesh.matrixWorld);
    if(inFist){
      inHand++;
      maxAnchor=Math.max(maxAnchor,centreHere.distanceTo(V(...state.hand)));
      point(centreHere.toArray(),state.hand);
    }else if(o.moved)point(mesh.position.toArray(),[o.x,o.y,o.z]);
    if(o.air)flying++;
    const gap=contacts.support(q);
    low=Math.min(gap.floor,low);deck=Math.min(gap.cart,deck);
    if(gap.cart< -1e-6||gap.floor< -1e-6)buried.push([s,gap.cart,gap.inside]);
    const hit=contacts.glove(g.mesh,mesh.matrixWorld.clone().invert());
    if(hit.hits)crossed.push([s,hit.hits,hit.parts]);
    if(!saved){
      if(s===marks.miss.step)eq([state.offer,b.holding],[-1,-1]);
      if(s===marks.reach.step||s===marks.open?.step){
        eq([state.offer,b.holding],[i,-1]);point(centreHere.toArray(),state.hand);
      }
      if(s===marks.take.step||s===marks.again?.step){
        assert(previous.every((n,j)=>Math.abs(n-mesh.matrixWorld.elements[j])<2e-6),'pickup jump');
      }
      if(s===marks.lift.step||s===marks.carry.step)assert(mesh.quaternion.angleTo(new T.Quaternion())<1e-6);
      if(s===marks.parked.step)assert(Math.abs(gap.cart)<1e-6);
      if(!hold&&s===3410)assert(Math.abs(gap.floor)<1e-6&&!o.air);
    }
    previous=mesh.matrixWorld.toArray();
    positions.push([s,previous,...g.group.position.toArray(),...g.group.quaternion.toArray(),{...g.state}]);
  }
  const r=await run(pool,rows,{hand,mount:attach,observe});
  eq(before,hash(rows));eq(r,ref,'controller, anchor, game or event drift: '+hand+' '+k);
  eq([frames,removed],[r.frames,1]);
  if(!saved){
    eq([crossed,buried],[[],[]]);assert(low>=-1e-6&&deck>=-1e-6);
    eq([inHand,flying],hold?[410,0]:rush?[205,41]:[249,41]);
  }else{
    // This is a real failure from the older, lower pickup. Keep it
    // detectable, not disguised as clearance or an alternative input.
    eq(crossed,[[957,79,{shoe:79}]]);
    eq(buried.map(([s,,count])=>[s,count]),[[967,11520],[977,11520]]);
    assert(buried.every(([,a])=>a<-.254&&a>-.255));
  }
  return {...summary(r),...sound,geometry:hash(geometry),position:hash(positions),inHand,flying,maxAnchor,
    low,deck,shapes,crossed,buried,removed};
}

async function controls(pool,hand){
  // Positive controls for the surface test. A vertex-only check can
  // miss the palm passing through the end of a solid grip.
  const {rows,marks}=journey(),bad=[];
  let c;
  const ref=await run(pool,rows.slice(0,marks.arc.row+1),{hand,mount:s=>mount(s,{fit:false}),observe:q=>{
    const {mesh}=q.trial;c??=collider(mesh);
    if(![3160,3368,3369].includes(q.b.steps))return;
    const hit=c.glove(pool.hands.left.mesh,mesh.matrixWorld.clone().invert());
    bad.push([q.b.steps,hit.hits,hit.parts]);
  }});
  eq(bad.map(([s,h])=>[s,h]),[[3160,32],[3368,32],[3369,311]]);
  eq(bad[2][2],{'wash pump':79,grip:214,spine:34});
  eq(ref.grabs,[3160]);
  return bad;
}
export async function verify(hand,pool){
  assert(hand==='left'||hand==='right');
  pool??=await prepare();
  const out={},total={steps:0,updates:0,frames:0,inHand:0,flying:0};
  for(const k of Object.keys(options)){
    const r=out[k]=await check(pool,hand,k);
    console.log('Case',hand,k,hash(r),JSON.stringify(r));
    if(!options[k].saved)for(const key of Object.keys(total))total[key]+=r[key];
  }
  const first=(a,b)=>a.findIndex((r,i)=>!b[i]||hash(r)!==hash(b[i]));
  for(const [wait,rush,keep] of [['upright','sprint','keep'],['fallen','dash','both']]){
    const {rows,marks}=tape(wait);
    eq(first(rows,tape(keep).rows),marks.release.row);
    eq(first(rows,tape(rush).rows),marks.floor.row+1);
    eq(out[wait].throws,out[rush].throws);eq(out[wait].landings,out[rush].landings);
  }
  const bad=await controls(pool,hand);
  const record={hand,assets:pool.assets,negative:bad,out,total};
  console.log('Checked',hand,hash(record),JSON.stringify({total,bad}));
  return record;
}
// Keep the failed low paths. The old item already disappears on a
// grip low enough to put the whole stock box underneath the cart top.
export async function deck(){
  const pool=await prepare();
  for(const hand of ['left','right'])for(const [k,opt] of Object.entries(options)){
    const {rows}=tape(k),a=cartSamples(),b=cartSamples();
    const ref=await run(pool,rows,{hand,observe:a.observe});
    const alt=await run(pool,rows,{hand,observe:b.observe,mount});
    eq(alt,ref);
    if(opt.saved){
      eq(a.item,[[967,24],[977,24]]);eq(b.item,[[967,11520],[977,11520]]);
      for(const {glove} of [a,b])eq(glove.map(([s])=>s),[957,967,977]);
    }else{
      eq([a.glove,b.glove,b.item],[[],[],[]]);
      if(opt.fallen){
        eq(a.item.length,10);eq(a.item[0],[3160,12]);
      }else eq(a.item,[]);
    }
    const samples=({item,glove})=>({item,glove});
    const row={run:hash(summary(ref)),original:samples(a),trial:samples(b)};
    console.log('Deck',hand,k,hash(row),JSON.stringify(row));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const hands=process.argv.slice(2);assert(hands.length<2);
  if(hands[0]==='deck')await deck();
  else{
    // The game caches the loaded glove pair. Fetch and verify the
    // assets once, then start every route with the same checked pool.
    const pool=await prepare();
    for(const side of hands.length?hands:['left','right'])await verify(side,pool);
  }
}
