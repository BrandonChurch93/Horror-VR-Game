// R452: reject an unverified visit before doing any picture comparison.
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gl} from './xr-edge-pair.mjs';
import {sha,digest} from './locker-night.mjs';
import {triggered,misty} from './comfort-release.mjs';
import {names} from './mist-route.mjs';
import {decode} from './mist-save.mjs';

const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x));
const near=(a,b,e=1e-7)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<e,a+' vs '+b);
export function samePose(a,b){
  eq(a.length,b.length);a.forEach((x,i)=>near(x,b[i],1e-5));
}
export const samples=['before','break','one','three','floor'];
const flat=['alarm','ready','half','last','fixed','clear','return'];
const expectedTitle=[true,'statue',true,0];

export function replies(requests,plan){
  const {release,m}=plan;
  eq(requests.filter(v=>v.key===release.asset).map(v=>v.hash),[release.js]);
  eq(requests.filter(v=>v.key==='index.html').map(v=>v.hash),[release.html]);
  for(const r of requests){
    const f=m.pkg.files.get(r.key);
    assert(f,r.key);eq([r.method,r.status,r.rejected,r.hash,r.n,r.type],
      ['GET',200,null,f.hash,f.b.length,f.type],r.key);
  }
}

function geometry(m,g){
  // Check coverage against room wings, not just the list given to the shader.
  const map=m.data.map,rooms=map.rooms.filter(r=>['west','east','centre'].includes(r.wing));
  const {mist,bake}=JSON.parse(m.pkg.site.read('config/showcase.json')).look;
  eq(bake.level,3);eq(mist.rooms.slice().sort(),rooms.map(r=>r.id).sort());
  eq([rooms.length,mist.heights,mist.rise,mist.start],[5,[.06,.16,.28],4,.25]);
  const want={positions:[],boxes:[],layers:[],triangles:[],options:[false,false,true,false,true,-1]};
  for(const room of mist.rooms)for(const box of rooms.find(x=>x.id===room).rects){
    const [l,t,r,b]=box;
    for(const [i,h] of mist.heights.entries()){
      const n=want.layers.length;
      for(const [x,z] of [[l,t],[r,t],[r,b],[l,b]]){
        want.positions.push(x,Math.fround(h),z);want.boxes.push(...box);want.layers.push(i);
      }
      want.triangles.push(n,n+2,n+1,n,n+3,n+2);
    }
  }
  eq(want.triangles.length,90);eq(g,want);return mist;
}

// The lights at the eye and in the shader are sampled from two different
// scene objects. Inactive pictures must really have the drawing disabled.
export function checkLight(s,config,stereo,masked){
  const {k,spot,mist}=s,on=s.fx.haze;
  if(!config){
    // The first, pre-hook desktop recording predates the beam observer.
    // Its mesh field must still exist and be null. A later replay of the
    // original has the spot field, also null because the mesh is absent.
    eq(mist,null);
    if(stereo||Object.hasOwn(s,'spot'))eq(spot,null);
    return;
  }
  eq([mist.visible,mist.mask>>>0,mist.depthWrite,mist.depthTest,mist.transparent],
    [on,masked?2**31:1,false,true,true]);
  if(!on){eq(spot,null);return;}
  assert(spot);
  const alpha=stereo?0:.5;
  near(spot.alpha,alpha);
  const ramp=Math.min(1,Math.max(0,(k-2011+alpha)/(60*config.rise)));
  near(spot.level,config.start+(1-config.start)*ramp*ramp*(3-2*ramp));
  near(spot.t,(k+alpha)/60);
  eq(spot.on,Number(s.beam));
  if(s.beam){
    eq(spot.at,spot.pos);samePose(spot.dir,spot.aim);near(Math.hypot(...spot.dir),1);
  }
}

export function timeline(rows,reference){
  let units=0;
  for(const [i,row] of rows.entries()){
    const want=plain(reference[i]),q=[...row];
    for(const j of [2,3])if(q[j]!==want[j]){
      near(q[j],want[j],.000010001);
      eq(Math.abs(Math.round(q[j]*1e5)-Math.round(want[j]*1e5)),1);
      q[j]=want[j];units++;
    }
    eq(q,want,'night update '+i);
  }
  return units;
}

export const ids=(stereo,kind,old)=>{
  if(kind==='return')return ['return'];
  if(kind==='main')return [...samples.flatMap(k=>k==='before'||old?[k]:[k,k+'-without',k+'-again']),
    ...(stereo?[]:flat)];
  return ['empty',...names.flatMap(n=>['fog','clear'].flatMap(m=>{
    const k=n+'-'+m;return [k,k+'-omit',k+'-again'];
  }))];
};

export function controls(a,plan){
  const {history:h,kind,view,frames}=a,{main}=plan,stereo=view==='stereo';
  const old=plan.release===triggered,staged=['open','hide'].includes(kind);
  const walked=kind==='return'||(!stereo&&!staged),{shots}=main;
  const take=staged?plan[kind]:main;
  eq(a.walk,take.stats);eq(a.route,digest(plan.facts));
  eq(a.fixture,staged?{pose:take.pose,place:take.place,hide:take.hide}:null);
  eq(frames.map(q=>q.tag),ids(stereo,kind,old));
  eq(h.phases,['night']);
  const keys=[['keydown','KeyE',true,shots.ready],['keyup','KeyE',true,shots.fixed],
    ...[shots.green,shots.clear].flatMap(k=>[['keydown','Tab',true,k],['keyup','Tab',true,k]])];
  eq(h.keys,walked?keys:[]);
  const last=staged?take.at+6:walked?shots.return:shots.floor;
  eq(h.steps.length,Math.ceil(last/15));
  for(const [i,row] of h.steps.entries()){
    const k=i*15,hot=k>=2010&&k<3525;
    eq([row[0],row[1],row[7].haze,row[7].camerasOut,row[9]],[k,i/4,hot,false,[]]);
    eq(row[6].map(f=>[f.code,f.brokeAt,f.fixedAt]),k<2010?[]:[['J3',33.5,hot?-1:58.75]]);
  }
  if(stereo){
    const {from,to}=a.entry;eq(to,staged?shots.floor:walked?shots.return:shots.before);
    eq(from,to-30);eq(h.poses[0].slice(0,2),[from,0]);
    let prev=from;
    for(const [k,n] of h.poses){eq(prev+n,k);prev=k;}
    eq(prev,last);
    if(staged){
      eq(h.poses.slice(0,4).map(p=>[p[0],p[1],p[6]]),[
        [2221,0,false],[2222,1,true],[2223,1,false],[2251,28,false]]);
      const hand=a.entry.switch;
      eq(hand[0].slice(0,2),[2221,0]);eq(hand[0][3],false);eq(hand[0][5],false);
      eq(hand.slice(1),[[2222,0,true,true,true,false],[2223,1,false,false,false,false],
        [2251,0,false,false,false,false]]);
      assert(h.steps.slice(-3).every(row=>row[5]===false));
    }
  }else eq([h.poses,a.entry],[[],undefined]);
  eq(h.moves,(stereo?a.entry.from:last)-(walked?shots.end-shots.ready:0));
  if(staged)return 0;
  const limit=Math.min(h.steps.length,plan.reference.length);
  return timeline(h.steps.slice(0,limit),plan.reference);
}

export async function visit(dir,plan,view,kind){
  const bytes=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(bytes));
  const {release,history:h,frames,size}=a,{main}=plan,stereo=view==='stereo',old=plan.release===triggered;
  const staged=['open','hide'].includes(kind);
  const width=stereo?1600:staged||view==='quest'?640:1280;
  eq(size,{width,height:stereo?800:width*9/16});
  eq([a.view,a.kind,release,a.served,a.errors,a.title],[view,kind,plan.release,plan.release.js,[],expectedTitle]);
  assert(old||plan.release===misty);assert(!old||kind==='main');
  eq(a.query,{mode:'live',tier:stereo?'quest':view,seed:83,sound:0});
  eq(a.device,stereo?sha(read('node_modules/iwer/build/iwer.min.js')):null);
  assert(a.version&&a.card);replies(a.requests,plan);
  const units=controls(a,plan);
  if(old)eq(h.geometry,undefined);
  const config=old?null:geometry(plan.m,h.geometry);
  const keys=Object.keys(a.files),cache=new Map();
  eq(readdirSync(dir).sort(),['session.json.gz',...keys.map(k=>a.files[k].path)].sort());
  for(const id of keys)await decode(dir,a.files,id,cache);
  const pixels={},rows={};let prev=0;
  for(const [i,f] of frames.entries()){
    const {tag,state:s,raw}=f,p=cache.get(raw);assert(p&&/^[0-9a-f]{64}$/.test(f.png));
    eq([f.width,f.height,a.files[raw].width,a.files[raw].height],[width,size.height,width,size.height]);
    const key=tag.split('-')[0],step=staged?2251+2*(names.indexOf(key)+1):main.shots[key];
    const rule=Math.ceil(step/15),beat=h.steps[rule-1];
    eq([s.k,s.t,s.rule,s.light,s.fx,s.jobs],[step,beat[1],rule,beat[9],beat[7],beat[6]],tag);
    eq([s.phase,s.hidden],kind==='hide'?['hidden',19]:['free',-1]);
    eq(s.room,['ready','half','last','fixed','clear'].includes(key)?'workshop':'paintings');
    checkLight(s,config,stereo,tag.endsWith('-without')||tag.includes('-clear'));
    if(stereo){
      eq(f.gl,[gl(p,size.height,0),gl(p,size.height,1)]);
      eq([f.eyes.step,f.eyes.views,f.eyes.beam],[step,2,s.beam]);
      assert(f.eyes.frame>prev&&f.eyes.head.eyesApart>0);prev=f.eyes.frame;
      assert(f.gl.every(v=>v.lit>0&&v.mean>0));
    }else eq([f.gl,f.eyes],[undefined,undefined]);
    if(staged){
      eq([s.torch,s.beam,s.awake,s.panel[0]],[false,false,[false,false,false],false]);
      samePose(s.pose.slice(0,2),plan[kind].pose.slice(0,2));
      if(i){
        const ix=names.indexOf(key),[name,shown,x,,z]=s.actors[ix];
        eq([name,shown],[key,true]);samePose([x,z],plan[kind].place);
        near(Math.hypot(x-s.pose[0],z-s.pose[1]),3);
      }
    }
    rows[tag]=f;pixels[tag]=p;
  }
  const metadata={dir,view,kind,game:release.game,session:sha(bytes),size,steps:h.steps.length,
    trace:digest(h.steps),units,requests:a.requests.length,draws:frames.length,files:keys.length,
    images:Object.fromEntries(frames.map(f=>[f.tag,f.raw]))};
  console.log(view,kind,release.game.slice(0,7),metadata.session,metadata.draws,'draws',units,'last-place differences');
  return {a,metadata,rows,pixels,size,stereo};
}
