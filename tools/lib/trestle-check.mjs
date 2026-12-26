// R747. Match an unmodified night against the temporary N12 support.
// node tools/lib/trestle-check.mjs [left|right]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {prepare,run} from './caddy-route.mjs';
import {centre} from './caddy-object.mjs';
import {snapshot,summary,shape,options} from './caddy-check.mjs';
import {collider,cartSamples} from './caddy-contact.mjs';
import {reel,extra} from './trestle-input.mjs';
import {mount} from './trestle-grip.mjs';
import {hash,hz,per,sim} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
const hidden=new T.Matrix4().makeScale(0,0,0).toArray();
const near=(a,b)=>assert(a.length===b.length&&a.every((x,i)=>Math.abs(x-b[i])<2e-6),a+' vs '+b);
const round=x=>+x.toFixed(5),point=v=>v.toArray().map(round);
export const cases=[...Object.keys(options),...extra];
const normal=k=>Object.hasOwn(options,k)&&!options[k].saved;
const fallen=k=>!!options[k]?.fallen||k==='side'||k==='tileside';
const over=k=>k==='over'||k==='retry';
// Expected body (not draw) steps: takes, release, first ground, rule cue.
const low={
  drop:[[958],990,1018,1020],still:[[958]],sampled:[[958],990,1038,1050],
  edge:[[994],1072,1099,1110],side:[[994],1072,1099,1110],
  over:[[994],1012,1033,1035],stay:[[994]],retry:[[994,1061],1012,1033,1035],
  short:[[1006],1084,1111,1125]
};
function events(r,k){
  eq([r.seed,hz,per],[1,60,15]);
  const {hold,rush}=options[k]??{},long=!low[k];
  const [grabs,release,floor,cue]=low[k]??(hold?[[3160]]:[rush?[3160]:[3160,4682],3369,3410,3420]);
  const history=r.beats.flatMap(b=>b.sounds.filter(s=>s.thing==='N12').map(s=>[b.step,s.what,s.kind]));
  const told=r.beats.flatMap(b=>b.told.filter(t=>t.what==='N12').map(t=>[b.step,t.type]));
  const beat=step=>r.beats.find(b=>b.step===step);
  eq(history,[...(fallen(k)?[[885,'knocked','clatter']]:[]),...(cue?[[cue,'landed','clatter']]:[])]);
  eq(told,[...(fallen(k)?[[885,'bump']]:[]),...(cue?[[cue,'thrown']]:[])]);
  eq(r.grabs,grabs);eq(r.throws.map(t=>t.step),release?[release]:[]);
  eq(r.landings.map(t=>t[0]),floor?[floor]:[]);
  if(release){
    const [t]=r.throws,[,x,y,z]=r.landings[0];
    eq([t.thing,y,round(t.speed)],[11,0,long?6.26418:k==='sampled'?8.25409:0]);
    if(t.speed===0)near(t.dir,[0,-1,0]);
    if(long)near(t.dir,[6,1.8,0]);
    near(t.anchor,t.foot);near(t.from,[t.foot[0],t.foot[1]+centre,t.foot[2]]);
    const a=beat(cue),noise=a.sounds.find(s=>s.thing==='N12'&&s.what==='landed');
    eq([noise.x,noise.z],[+x.toFixed(2),+z.toFixed(2)]);
    if(long){
      eq([a.mode,a.t,a.player,a.last,sim.nodeAt(x,z),sim.nodeAt(noise.x,noise.z)],
        ['hunt',57,false,2219,2219,2219]);
      if(!rush){
        for(let j=3480;j<4080;j+=per)eq([beat(j).mode,beat(j).player],['search',false]);
        eq([beat(4080).mode,r.steps],['patrol',4729]);
        assert(beat(4080).told.some(e=>e.type==='giveup'&&e.who==='listener'));
      }
    }
  }
  if(hold)assert(r.beats.filter(b=>b.awake).every(b=>b.mode==='patrol'));
  if(rush)eq([beat(3435).player,beat(3435).mode,r.result.caughtBy,r.result.endT],[true,'hunt','listener',58]);
  else eq(r.result,null);
  return {history,told};
}
function peak(){
  let n=0,step=null;
  return {add(x,s){assert(Number.isFinite(x));if(x>n){n=x;step=s;}},value:()=>[step,round(n)]};
}
export async function check(pool,hand,k){
  const {rows,marks}=reel(k),input=hash(rows),stocks=[],original=cartSamples();
  const ref=await run(pool,rows,{hand,observe:q=>{stocks.push(snapshot(q));original.observe(q);}});
  const sound=events(ref,k),cart=cartSamples(),positions=[],modes=[],mismatch=[],heldSteps=[];
  let faces,geometry,freed=0,material=0,removed=0,frames=0,flying=0,steady=0,latched=0;
  let initial,previous,lowest=Infinity,clearance=Infinity,airGap=Infinity;
  const guide=peak(),offset=peak(),motion=peak(),handle=peak(),first={},special=[];
  function attach(setup){
    const old=setup.things.group.children.slice(),trial=mount(setup),{mesh}=trial;
    const buffers=shape(mesh);
    geometry=hash(buffers);faces=collider(mesh);eq(faces.nonzero,buffers.triangles);
    mesh.geometry.addEventListener('dispose',()=>freed++);
    mesh.material.addEventListener('dispose',()=>material++);
    return {...trial,remove(){
      trial.remove();trial.remove();assert.throws(trial.sync,/Detached trestle/);
      eq([freed,material,mesh.parent],[1,1,null]);
      const now=setup.things.group.children;
      assert(old.length===now.length&&old.every((c,j)=>c===now[j]));
      setup.scene.updateMatrixWorld(true);
      if(frames)eq(snapshot(setup),stocks[frames-1],'restore '+hand+' '+k);
      removed++;
    }};
  }
  function observe(q){
    const {b,i,o,held,box,things,state,trial,up,down}=q,g=pool.hands.left;
    const {mesh,state:fit}=trial,s=b.steps,inHand=b.holding===i,mode=fit.mode;
    const id=hand+' '+k+' '+s,source=stocks[frames++],actual=snapshot(q);
    eq([box.count,held.count,box.visible,mesh.visible,held.visible],[33,1,true,true,inHand],id);
    eq([up.userData.shown,!!(up.layers.mask&1),down.visible],[!down.visible,!down.visible,fallen(k)&&s>=885],id);
    eq(mesh.parent===things.group,true);eq(g.group.parent.scale.x,hand==='left'?1:-1);
    eq(source.scene,actual.scene,'changed other draw '+id);
    eq(actual.instances,[hidden,inHand?hidden:source.instances[1]],id);
    const visible=source.instances.map(a=>new T.Matrix4().fromArray(a).determinant()!==0);
    eq([visible[0],visible[1]&&held.visible],[!inHand,inHand]);
    eq(fit.raw,state.hand,id);
    const matrix=mesh.matrixWorld.toArray(),grip=V(0,centre,0).applyMatrix4(mesh.matrixWorld);
    const palm=V().setFromMatrixPosition(g.group.matrixWorld),raw=V(...state.hand);
    for(const obj of [mesh,g.group,g.group.parent,g.mesh,...g.mesh.skeleton.bones])
      assert(obj.matrixWorld.elements.every(Number.isFinite),id);
    assert([...raw,...grip,...palm,fit.offset,fit.weight].every(Number.isFinite),id);
    if(modes.at(-1)?.[1]!==mode)modes.push([s,mode]);
    if(normal(k))eq(mode,'free',id);
    if(inHand){
      heldSteps.push(s);handle.add(raw.distanceTo(grip),s);
      if(mode==='free')near(raw.toArray(),grip.toArray());
    }
    if(o.air)flying++;
    if(mode!=='free'){
      guide.add(fit.offset,s);offset.add(raw.distanceTo(palm),s);
    }
    // Report actual one-step changes only. Do not divide the old
    // multi-step gaps by the sample spacing and call that continuous.
    if(previous&&previous.s===s-1&&(mode!=='free'||previous.mode!=='free'))
      motion.add(palm.distanceTo(previous.palm),s);
    const gap=faces.support(q);
    lowest=Math.min(gap.floor,lowest);clearance=Math.min(gap.cart,clearance);
    assert(gap.floor>=-1e-6&&gap.cart>=-1e-6&&gap.inside===0,id+' '+JSON.stringify(gap));
    cart.observe(q);
    const hit=faces.glove(g.mesh,mesh.matrixWorld.clone().invert());
    eq(hit,{hits:0,parts:{}},id+' glove');
    if(!inHand&&o.moved&&!over(k))near(mesh.position.toArray(),[o.x,o.y,o.z]);
    if(o.air&&!over(k))airGap=Math.min(airGap,gap.cart);
    if(ref.grabs.includes(s)){
      assert(inHand&&previous&&!previous.inHand,id);near(previous.matrix,matrix);
      eq(previous.offer,i,id);
    }
    // Sparse original: the game accepts at 958; the first draw of a
    // closed hand is at 967. No claim about the nine intervening steps.
    if(!previous?.inHand&&inHand){
      near(previous.matrix,matrix);eq(previous.offer,i);
      first[s]={raw:point(raw),grip:point(grip),mode,offset:round(fit.offset),foot:round(gap.floor)};
    }
    if(['drop','still','sampled'].includes(k)&&[957,967,977].includes(s)){
      near(point(raw),[15.59602,.98414,10.69964]);near(point(grip),[15.6,1.3,10.55]);
      assert(Math.abs(gap.cart)<1e-6);eq(mode,s===957?'reach':'lift');
    }
    if(k==='short'&&s>=973&&s<=999){
      const other=hand==='left'?'right':'left';
      eq([b.holding,q.row[hand].buttons[1],q.row[other].buttons[1]],[-1,1,0],id);
      assert(g.state.rest>.9,id);latched++;
      if(s===976)eq(state.offer,-1);
      if(s===999)eq([mode,state.offer],['miss',i]);
    }
    if(k==='stay'&&s>=994){
      initial??=matrix;eq(matrix,initial);eq([b.holding,mode],[i,'lift']);steady++;
    }
    if(over(k)&&s>=1011&&s<=1060){
      initial??=matrix;near(matrix,initial);
      assert(Math.abs(gap.floor-gap.top)<1e-6);
      if(s>1011){
        // Physical disagreement, not a pass: the mesh rests on the
        // deck while the stock trajectory still goes to the floor.
        const air=s<1033;
        eq([mode,o.air,state.offer,q.body.takeable(),b.holding],
          [air?'early support':'supported',air,air?-1:i,air?-1:i,-1],id);
        assert(o.y<gap.floor);mismatch.push([s,round(gap.floor),round(o.y),o.air]);
      }
    }
    if(k==='side'&&s===1033){
      const angle=mesh.quaternion.angleTo(new T.Quaternion());
      assert(angle>0&&angle<Math.PI&&inHand&&mode==='lift');special.push([s,round(angle)]);
    }
    if((k==='edge'||k==='side'||k==='short')&&s===marks.release.step){
      eq([o.air,inHand,mode],[true,false,'uncurl']);assert(gap.cart>0);
      special.push([s,round(gap.floor),round(gap.cart)]);
    }
    if(!over(k)&&s===ref.landings[0]?.[0])assert(Math.abs(gap.floor)<1e-6&&!o.air,id);
    if(k==='tile'||k==='tileside'){
      if(s===4682){
        eq(mode,'lift',id);
        assert(Math.abs(gap.floor)<1e-6,id);
        near([raw.y,grip.y],[.12,.3]);
      }
      if(s===4729)eq([inHand,mode],[true,'free']);
    }
    positions.push([s,matrix,...g.group.position,...g.group.quaternion,{...g.state}]);
    previous={s,matrix,palm,mode,inHand,offer:state.offer};
  }
  const r=await run(pool,rows,{hand,mount:attach,observe});
  eq(hash(rows),input);eq(r,ref,'game or controller drift '+hand+' '+k);
  eq([frames,removed,cart.item,cart.glove],[r.frames,1,[],[]]);
  eq([steady,latched,mismatch.length,mismatch.filter(x=>x[3]).length],
    [k==='stay'?67:0,k==='short'?27:0,over(k)?49:0,over(k)?21:0]);
  if(options[k]?.saved){
    eq(original.item,[[967,24],[977,24]]);
    eq(original.glove,[[957,803],[967,861],[977,861]]);
    eq(Object.keys(first),['967']);
  }
  if(k==='sampled')eq(Object.keys(first),['958']);
  if(normal(k))eq(modes,[[0,'free']]);
  if(['edge','side','short'].includes(k))assert(airGap>0);
  const conflicts=mismatch.filter(([s])=>[1012,1032,1033,1035,1060].includes(s));
  const stock=Object.fromEntries(['glove','item'].map(p=>[p,[original[p].length,hash(original[p])]]));
  return {...summary(r),...sound,geometry,position:hash(positions),inHand:heldSteps.length,flying,first,
    modes,guide:guide.value(),palm:offset.value(),motion:motion.value(),handle:handle.value(),
    lowest,clearance,airGap:Number.isFinite(airGap)?airGap:null,special,latched,steady,conflicts,
    removed,stock,crossed:[],buried:[...cart.item,...cart.glove]};
}

export async function verify(pool,hand){
  assert(hand==='left'||hand==='right');
  const out={},total={steps:0,frames:0,updates:0,inHand:0,flying:0};
  for(const k of cases){
    const a=out[k]=await check(pool,hand,k);
    for(const key of Object.keys(total))total[key]+=a[key];
    console.log('Fit',hand,k,hash(a),JSON.stringify(a));
  }
  for(const [key,control] of [['tile','upright'],['tileside','fallen']]){
    for(const name of ['throws','landings','history','told','grabs','rules'])eq(out[key][name],out[control][name]);
  }
  for(const key of ['over','stay','retry','edge']){
    const {rows,marks}=reel(key),a=reel('over');
    eq(rows.slice(0,marks.held.row+1),a.rows.slice(0,a.marks.held.row+1));
  }
  eq(reel('retry').rows.slice(0,reel('over').rows.length),reel('over').rows);
  assert.notEqual(out.drop.inputs,out.sampled.inputs);
  const digest=hash({hand,assets:pool.assets,out,total});
  console.log('Verified',hand,digest,JSON.stringify(total));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length<2);
  const pool=await prepare();
  for(const side of args.length?args:['left','right'])await verify(pool,side);
}
