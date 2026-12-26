// R715. Replay the contact on the CPU. At *every* integral catch age
// through the last lit picture, test actual front surfaces, not a ray
// through the head joint or a bounding box. This is not another render.
// node tools/lib/quay-arc.mjs [out/work/QUAY]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Euler,Vector3,Triangle} from 'three';
import sharp from 'sharp';
import {buildCreatures} from '../../src/creatures/standins.js';
import {BODY_DT as dt} from '../../src/core/time.js';
import {engine} from './dock-throw-replay.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {map,nav,rules,hz,hash} from './listener-walk.mjs';
import {loadingBay} from './trolley-pass-play.mjs';
import {progress} from './catch-poses.mjs';
import {distances} from './parallax-depth.mjs';
import {dock} from './amber-eyes.mjs';
import {schedule,ages} from './amber-live.mjs';
import {pair} from './quay-run.mjs';
const eq=assert.deepStrictEqual,C=rules.stage.catch,end=Math.round((C.turn+C.face)*hz);
const n=640,toCm=x=>+x.toFixed(2)||0,V=()=>new Vector3(),M=()=>new Matrix4();
const sides=['before','after'],near=(a,b,tag,eps=2e-9)=>assert(Math.abs(a-b)<eps,tag+' '+a+' vs '+b);
const compare=(a,b,tag)=>{eq(a.length,b.length);a.forEach((x,i)=>near(x,b[i],tag+'#'+i));};

// Advance the creature through all player steps with the same hearing
// and stance as game.step. The headset transform uses G.caught().from
// (rounded to cm) but the flat lunge uses the actual session position.
export async function motion(){
  const {api}=await engine(),p=schedule('light'),cast=buildCreatures(map,rules);
  const a=actorOf(()=>cast,1),{root,head}=a.r,bulb=a.piece('bulb').mesh;
  let steps=0,body,b,at;
  const ref=loadingBay({...api,makeFix(o){
    const fix=api.makeFix(o);
    return {...fix,frame(params){
      fix.frame(params);
      if(body)return;
      const s=o.game.session,advance=s.step;
      body=o.game.body;b=body.state;eq(b.steps,0);
      s.step=()=>{
        advance();eq(b.steps,++steps);
        at=[0,1,2].map(i=>s.creature(i,1));
        const j=at[2].heard;
        cast.step(at,j<0?null:[nav.x[j],nav.y[j]],b.phase==='free'?[b.x,b.eye,b.z]:null);
      };
    }};
  }},p);
  const s=ref.summary,control=p.rows.at(-1),flat=body.view(0,steps*dt).pos;
  eq([p.seed,p.enemy,p.eye,hz,dt,steps,end,s.t,s.result?.caughtBy,b.phase,b.hidden,b.torch],
     [7,1,n,60,1/60,3466,84,57.75,'lamp','entering',1,true]);
  eq(flat,[b.px,b.peye,b.pz]);
  eq(control.head.slice(0,3),[0,1,0]);near(b.pitch*180/Math.PI,-14,'head pitch',1e-5);
  const from=[at[1].x,at[1].z],shownFrom=from.map(toCm),height=control.head[1];
  const aim=([x,z])=>Math.atan2(flat[0]-x,flat[2]-z);
  const initial=aim(shownFrom),delta=b.yaw-initial,spin=Math.atan2(Math.sin(delta),Math.cos(delta));
  const source=M().makeRotationY(initial).setPosition(...flat).invert();
  const saved=[];
  for(let k=0;k<=end;k++){
    const t=k*dt,{u,lit,shake}=progress(1,t);
    assert(lit);
    if(k)cast.step(at.map((c,i)=>({...c,vx:0,vz:0,...(i===1?{lit:false}:{})})),null);
    cast.place(at);
    cast.lunge(1,from,flat,aim(from)+Math.PI,u,shake,lit,C.weaveHeadset,Math.min(1,2*t/C.turn));
    const w=Math.min(1,t/C.turn),yaw=initial+spin*w,pitch=b.pitch*w;
    const xr=M().makeRotationFromEuler(new Euler(pitch,yaw,0,'YXZ')).setPosition(b.x,height,b.z);
    root.updateMatrix();xr.multiply(source).multiply(root.matrix).decompose(root.position,root.quaternion,V());
    cast.group.updateMatrixWorld(true);assert(root.visible);
    const position=o=>o.getWorldPosition(V()).toArray();
    saved.push({k,pose:a.take(),yaw,pitch,head:position(head),root:position(root),bulb:position(bulb),
      mid:k?[b.x,height,b.z]:[b.px,height,b.pz]});
  }
  return {saved,a,control,trace:{steps,clock:s.t,rules:s.rules,body:s.body,commands:p.commands,
    height,from,shownFrom,flat,target:[b.x,height,b.z],yaw:b.yaw,pitch:b.pitch}};
}

// The inside of the mouth, jaw, bulb, head, stalk, neck and body
// receive separate IDs. Do NOT count a hidden part twice. Test now
// against the solid room at BOTH heights, with no player or hands.
export function geometry(a,mid,lenses){
  const tri=new Triangle(),p=V(),q=[mid,...lenses.map(x=>new Vector3().fromArray(x.view,12))];
  const nearest=q.map(()=>({distance:Infinity,part:null})),list=[];
  let low=Infinity,high=-Infinity;
  for(const {pts,tri:indices,name,values} of a.geometry()){
    if(name==='bulb'){
      low=Math.min(...values.map(v=>v.y));high=Math.max(...values.map(v=>v.y));
    }
    for(const corners of indices){
      const points=corners.map(k=>pts[k]);list.push({tri:points,name});
      tri.set(...points);
      for(const [j,pt] of q.entries()){
        const distance=tri.closestPointToPoint(pt,p).distanceTo(pt);
        assert(Number.isFinite(distance));
        if(distance<nearest[j].distance)nearest[j]={distance,part:name};
      }
    }
  }
  return {list,low,high,nearest};
}

function layers(eye,actor,rooms,seen,index){
  const {depth,names,owner}=distances(eye,actor,null,n),counts={};
  const feature=['head','jaw','maw','bulb','stalk'];
  for(const name of [...feature,'rest'])counts[name]={
    front:0,before:0,after:0,newVan:0,uncovered:0,newOther:0,oldFloor:0,
    // Only matched saved exposures supply these counts. They indicate
    // a strong response on removal, not an engine surface ID.
    strong:seen?[0,0]:null,confirmedLoss:seen?0:null};
  const tables=names.map(name=>counts[feature.includes(name)?name:'rest']);
  const [old,trial]=rooms,van=trial.names.indexOf('van'),floor=old.names.indexOf('dock_floor');
  assert(van>0&&floor>0);
  for(let j=0;j<owner.length;j++){
    const id=owner[j];if(!id)continue;
    const c=tables[id],d=depth[j],was=d>old.depth[j],now=d>trial.depth[j];
    c.front++;
    if(was)c.before++;else if(old.owner[j]===floor)c.oldFloor++;
    if(now)c.after++;
    const behind=trial.owner[j]===van;
    if(was&&!now){if(behind)c.newVan++;else c.newOther++;}
    if(!was&&now)c.uncovered++;
    if(!seen)continue;
    const y=Math.floor(j/n),i=3*(j+(y+index)*n);
    let strongBefore=false;
    for(const h of [0,1]){
      const {live:x,pursuer,bulb}=seen[h].b,z=names[id]==='bulb'?bulb:pursuer;
      const strong=Math.abs(x[i]-z[i]+x[i+1]-z[i+1]+x[i+2]-z[i+2])>9;
      if(h===0)strongBefore=strong;
      if(strong&&(h?now:was))c.strong[h]++;
      if(h===1&&was&&!now&&behind&&strongBefore&&!strong)c.confirmedLoss++;
    }
  }
  for(const c of Object.values(counts))eq(c.after,c.before-c.newVan-c.newOther+c.uncovered);
  return counts;
}

function intervals(marks){
  const a=[];
  for(const k of marks)if(a.length&&a.at(-1)[1]===k-1)a.at(-1)[1]=k;else a.push([k,k]);
  return a;
}
export async function sweep(data,verbose=false){
  const {saved,a,trace,control}=await motion(),{faces,digest}=await dock();
  const dh=trace.height-map.hides[1].eye;
  const taps=sides.map(key=>new Map(data[key].result.light.observations
    .filter(o=>o.s.step===trace.steps).map(o=>[o.s.age??0,o])));
  for(const t of taps)eq([...t.keys()],[0,...ages]);
  const rows=[],ties=[],eyesAt=k=>taps.map(t=>t.get(k).s.draw.eyes);
  // The emulator uses the same two lens transforms after the first
  // packet; no controller updates are interpolated from one to another.
  const lens=[eyesAt(0),eyesAt(1)];
  const fixed=lens.map(set=>set.map(es=>es.map(eye=>distances(eye,faces,null,n))));
  for(const q of saved){
    const {k}=q,slot=Number(k>0),eyes=lens[slot][1];
    const centre=V().fromArray(eyes[0].view,12).lerp(V().fromArray(eyes[1].view,12),.5);
    compare(centre.toArray(),q.mid,'mid '+k);
    let seen=null;
    if(taps[0].has(k)){
      ties.push(k);seen=taps.map(m=>m.get(k));
      for(const [h,{s,r}] of seen.entries()){
        eq(r.controls.head,control.head);eq(r.caught.from,trace.shownFrom);
        eq(s.draw.eyes,lens[slot][h]);
        near(r.catch.aim.pitch,q.pitch,'pitch '+k);near(r.catch.aim.yaw,q.yaw,'yaw '+k);
        for(const part of ['head','root','bulb']){
          const actual=part==='head'?r.catch.head:s.source[part];
          compare(actual,q[part].map((x,j)=>x-(j===1&&!h?dh:0)),part+' '+k);
        }
        for(const [j,e] of s.draw.eyes.entries()){
          eq(e.proj,eyes[j].proj);
          compare(e.view,eyes[j].view.map((x,i)=>x-(i===13&&!h?dh:0)),'view');
        }
      }
    }
    a.at(q.pose);
    const {list,nearest,low,high}=geometry(a,centre,eyes),metrics=[];
    for(const [j,e] of eyes.entries())metrics.push(layers(e,list,fixed[slot].map(set=>set[j]),seen,j));
    const row={k,sampled:!!seen,head:q.head.map(round),bulb:q.bulb.map(round),low:round(low),high:round(high),
      nearest:nearest.map(({distance,part})=>[round(distance),part]),metrics};
    rows.push(row);
    if(verbose&&seen)console.log('Surface',JSON.stringify(row));
  }
  eq(ties,[0,...ages.slice(0,-1)]);
  const any=f=>intervals(rows.filter(f).map(r=>r.k));
  const closest=[0,1,2].map(i=>rows.map(q=>[...q.nearest[i],q.k]).sort((x,y)=>x[0]-y[0])[0]);
  const blocked={};
  for(const name of Object.keys(rows[0].metrics[0])){
    blocked[name]=[0,1].map(i=>{
      const all=rows.map(q=>q.metrics[i][name]),touched=all.filter(q=>q.confirmedLoss>0);
      const most=all.reduce((best,c,j)=>all[best].newVan>=c.newVan?best:j,0);
      return {when:any(r=>r.metrics[i][name].newVan>0),peak:all[most].newVan?[most,all[most].newVan]:null,
        measured:touched.length?all.flatMap((c,j)=>c.confirmedLoss>0?[[j,c.confirmedLoss]]:[]):[]};
    });
  }
  const summary={poses:rows.length,ties,closest,belowBefore:any(q=>q.high<dh),belowAfter:any(q=>q.high<0),
    intersectsFloorAfter:any(q=>q.low<0&&q.high>=0),minimumBulbVertex:Math.min(...rows.map(q=>q.low)),
    centreBelowAfter:any(q=>q.bulb[1]<0),blocked};
  return {trace,summary,digest,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await sweep(await pair(process.argv[2]),true);
  console.log('Motion',JSON.stringify(r.trace));
  console.log('Surface trace',hash(r),JSON.stringify(r.summary));
}
