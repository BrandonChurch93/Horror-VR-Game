// R727. Attribute actual text fragments at each display, and measure
// movement of the board centre between displays in each moving eye.
// node tools/lib/ledge-check.mjs [out/work/ledge574] [--route]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {BoxGeometry,Matrix4,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {distances} from './parallax-depth.mjs';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {order} from './clasp-live.mjs';
import {pair as prior,folder as last} from './hem-run.mjs';
import {beam} from './hem-check.mjs';
import {control,prepare,classify,marks} from './hem-sight.mjs';
import {moving,trace} from './hem-turn.mjs';
import {score} from './van-xr-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {current,candidate} from './ledge-build.mjs';
import {safety} from './ledge-safety.mjs';
import {compare} from './ledge-route.mjs';
import {poses} from './ledge-live.mjs';
import {pair,reference,folder} from './ledge-run.mjs';

const eq=assert.deepStrictEqual,n=640,round=x=>+x.toFixed(6);
const earlier='18de6ac3c00af7c279f912d8b3b91636d3a272ad45b1e26fe742d56bb4bfb9f4';
export async function load(dir=folder){
  const ref=await reference(),data=await pair(dir,ref);
  const {trial:hem}=await prior(process.env.HEM??last,ref);
  eq(hash(hem.store),earlier);
  return {...data,hem};
}
export async function routes({prev,trial,hem}){
  eq([hash(prev.store),hash(hem.store)],[control,earlier]);
  const build=await candidate(),cases=[];
  try{
    for(const mode of order){
      const c=compare(mode,prev.result[mode],trial.result[mode],hem.result[mode],build);
      console.log('Visit',JSON.stringify(c));cases.push(c);
    }
  }finally{build.site.clean();}
  const using=beam(trial.result.beam),scope=await safety();
  eq(scope.identity,'8a1a34722821ac82ba750d18af3996f2c6a9fa2989b0342de0aacd11159f925e');
  eq(beam(prev.result.beam),using);eq(beam(hem.result.beam),using);
  const pull=trial.result.beam.v.log.filter(r=>poses.includes(r.game.steps)&&r.edge?.held)
    .map(r=>{
      eq([r.cur.code,r.cur.mode,r.cur.held,r.controls.left.buttons[1],r.controls.right.buttons[1]],
        ['H17','in',true,1,0]);
      return {k:r.game.steps,mm:round(1000*r.edge.d),pulse:r.pulses,use:!!r.intent.use};
    });
  eq(pull.map(t=>t.k),[39015,39018,39021,39024,39027,39028,39030]);
  eq(pull.map(t=>t.pulse),[4,4,4,4,4,5,5]);
  eq(pull.map(t=>Math.round(t.mm)),[0,50,100,150,199,200,200]);
  eq(pull.find(t=>t.use).k,39028);
  console.log('Pull',JSON.stringify(pull));
  return {control,earlier,trial:hash(trial.store),code:current.trial,cases,using,pull,scope};
}

function centre(cam,board){
  const p=new Vector3().copy(board).applyMatrix4(new Matrix4().fromArray(cam.view).invert());
  assert(p.z<0);p.applyMatrix4(new Matrix4().fromArray(cam.proj));
  const y=(1-p.y)*n/2;
  assert(y>0&&y<n);return y;
}
function path({frames,data,sides,worst},obs){
  const centres=[],moves=[];
  for(const [i,r] of frames.entries()){
    const k=r.game.steps,{s}=obs.get(k);
    const ys=s.draw.eyes.map((cam,e)=>{
      const q=data[2*i+e];eq(q.step,k);
      const y=centre(cam,r.board);
      assert(Math.abs(centre(q.cam,r.board)-y)<.005);
      assert(y/n>q.field.down[0]&&y/n<q.field.down[1]);
      return y;
    });
    if(i){
      const last=frames[i-1],from=last.game.steps;
      const rise=ys.map((y,e)=>round(centres[i-1][e]-y));
      moves.push({from,to:k,ms:round((k-from)*1000/hz),reset:r.board.yaw!==last.board.yaw,rise});
    }
    centres.push(ys);
  }
  const change=moves.find(v=>v.to===39002);
  eq([change.from,change.ms,change.reset],[38999,50,true]);
  const maximum=[0,1].map(e=>Math.max(...moves.map(q=>Math.abs(q.rise[e]))));
  return {sides:sides.map(round),worst,centres:centres.map(a=>a.map(round)),moves,change,maximum};
}
export function motion({prev,hem,trial}){
  const visits=[prev,hem,trial].map(v=>v.result.beam);
  const obs=new Map(visits[2].observations.filter(x=>poses.includes(x.s.step)).map(x=>[x.s.step,x]));
  eq([...obs.keys()],poses);
  const all=visits.map(trace);
  for(const [j,t] of all.entries()){
    eq(t.data.map(d=>d.cam),all[0].data.map(d=>d.cam));
    eq(t.data.filter(d=>d.image&&!d.e).map(d=>d.step),j===2?poses:marks);
  }
  const [stock,previous,now]=all.map(v=>path(v,obs));
  const times=p=>p.moves.filter(m=>m.reset).map(m=>m.to);
  eq(times(now),times(stock));eq(times(now),times(previous));
  for(const layout of [stock,previous,now])
    console.log('Travel',JSON.stringify({change:layout.change,peak:layout.maximum,margin:layout.sides}));
  return {stock,previous,now};
}

// Treat a nonzero RGB change from removing only the text as ink, not
// just the bright centre of the letters. A dark outline counts too.
// Overlap is tested against the front-most reconstructed part, not
// merely the pixels left visible when the actor alone is removed.
function describe(q){
  const visible=Object.entries(q.parts).filter(([k])=>k!=='outside'&&k!=='blocked');
  const touched=visible.filter(([,v])=>v.ink>0);
  const legs=['legs 0','legs 1'].map(k=>q.parts[k]).filter(v=>v.pixels);
  const below=legs.length?q.box[1]-Math.max(...legs.map(v=>v.bounds[3]))-1:null;
  const contact=Object.fromEntries(touched.map(([k,v])=>[k,{
    total:v.pixels,ink:v.ink,shared:v.shared,bright:v.bright,contrast:v.covered,rows:v.rows,across:v.across
  }]));
  assert(q.ink>0&&q.light>0&&q.box.every(x=>x>0&&x<n-1));
  return {ink:q.ink,bright:q.light,box:q.box,shared:q.shared,below,contact};
}
// way.js: the on-screen H17 pull is an upright box even as the
// hinged lid swings. Use the reported moving handle, not its rest
// point or the player's wrist. Keep even the part behind the glove.
// The entire ink rectangle must miss this conservative silhouette.
function handle(r,s,now){
  const edge=r.edge;
  eq([r.edgeShown,edge.code,edge.mode,edge.kind,edge.open],[true,'H17','in','shut',true]);
  const {thick,long}=XR.way.bar;
  const g=new BoxGeometry(thick,long,thick),triangles=[];
  const at=new Vector3(...edge.handle);
  for(let j=0;j<g.index.count;j+=3){
    const tri=[0,1,2].map(k=>new Vector3().fromBufferAttribute(g.attributes.position,g.index.getX(j+k)).add(at));
    triangles.push({tri,name:'pull'});
  }
  g.dispose();
  return s.draw.eyes.map((cam,e)=>{
    const {owner}=distances(cam,triangles);
    let pixels=0,top=n,bottom=-1,left=n,right=-1;
    for(let i=0;i<owner.length;i++)if(owner[i]){
      pixels++;
      const x=i%n,y=Math.floor(i/n);
      top=Math.min(top,y);bottom=Math.max(bottom,y);
      left=Math.min(left,x);right=Math.max(right,x);
    }
    if(!pixels)return null;
    const [x0,y0,x1,y1]=now.eyes[e].data.box;
    const gap=Math.max(left-x1,x0-right,top-y1,y0-bottom)-1;
    return {pixels,box:[left,top,right,bottom],gap,rows:top-y1-1};
  });
}
function sample(s,buf,geo,room,live){
  // Only the new player view has its own repeated draw. The alternative
  // heights are measured from stopped views, not passed off as repeats.
  const {mesh,hands}=geo;
  const seen=live?score(buf.live,buf.pursuer,buf.again,n,s.head):
    [0,1].map(e=>compareEye(buf.live,buf.pursuer,n,e,s.head[e]));
  const eyes=s.draw.eyes.map((cam,e)=>{
    const q=classify(cam,e,mesh,s.head[e],room,hands,buf,seen[e]);
    return {data:describe(q),full:hash(q),projection:hash(Object.values(q.parts).map(v=>[v.pixels,v.bounds]))};
  });
  return {frame:sha(buf.live),out:sha(buf.pursuer),eyes};
}
export async function coverage(data){
  const visit=data.trial.result.beam;
  const {positions,room,sim}=await prepare(visit,poses);
  eq(sim.changes,[[39031,650.5,'entering'],[39106,651.75,'hidden']]);
  const records=[],steps=visit.observations.filter(({s})=>poses.includes(s.step));
  eq(steps.map(p=>p.s.step),poses);
  for(const {s,b,r} of steps){
    const k=s.step,geo=positions.get(k);
    assert(b.live.equals(b.held)&&b.live.equals(b.again));
    eq([r.i,r.game.steps,r.views,r.game.torch,s.actor],[s.index,k,2,true,0]);
    const stopped=key=>sample(s,{live:b[key],bare:b.bare,pursuer:b[key+'Out']},geo,room,false);
    const stock=stopped('stock'),previous=moving.includes(k)?stopped('hem'):stock;
    const now=sample(s,b,geo,room,true);
    for(const side of [0,1]){
      const picks=[stock,previous,now].map(q=>q.eyes[side]);
      eq(picks[0].projection,picks[1].projection);eq(picks[0].projection,picks[2].projection);
    }
    const row={step:k,pull:r.edge?.d,grip:r.edge?.held,handle:handle(r,s,now),pose:hash(geo.mesh.bones),
      lens:hash(s.draw.eyes),bare:sha(b.bare),letters:hash(s.letters),stock,previous,now};
    records.push(row);
    console.log('Eye',k,...[stock,previous,now].map(q=>JSON.stringify(q.eyes.map(v=>
      [v.data.below,v.data.shared,v.data.contact]))));
  }
  eq(new Set(records.map(r=>r.letters)).size,1,'same writing for the entire offer');
  const tests={};
  for(const kind of ['stock','previous','now']){
    const contacts=[],gaps=[];
    for(const q of records)for(const [e,{data:v}] of q[kind].eyes.entries()){
      if(Object.keys(v.contact).length)contacts.push({step:q.step,e,parts:v.contact});
      if(q.step===38990)gaps.push(v.below);
    }
    tests[kind]={gaps,contacts};
  }
  eq(tests.previous.gaps,[11,14]);
  const travel=motion(data);
  const {stock,now}=travel;
  const intact=now.sides.every(x=>x>0);
  const noExtra=now.moves.every((m,i)=>!m.reset||m.rise.every((x,e)=>
    Math.abs(x)<=Math.abs(stock.moves[i].rise[e])))&&now.maximum.every((x,e)=>x<=stock.maximum[e]);
  const clear=tests.now.contacts.length===0;
  const pullClear=records.every(t=>t.handle.every(box=>box?box.gap>0:!t.grip));
  const result={intact,noExtra,clear,pullClear};
  console.log('Handle',JSON.stringify(records.map(t=>[t.step,...t.handle.map(q=>q?.rows??null)])));
  console.log('Decision checks',JSON.stringify({result,tests}));
  return {room:hash(room.stamp),sim,records,tests,travel,result};
}
export async function verify(data){
  const route=await routes(data),sight=await coverage(data);
  return {...route,sight};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,what,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(what===undefined||what==='--route');
  sharp.cache(false);sharp.concurrency(1);
  const data=await load(dir),proof=await (what?routes:verify)(data);
  console.log('Ledge verified',hash(proof),'store',proof.trial,'eyes',proof.sight?hash(proof.sight):'not run');
}
