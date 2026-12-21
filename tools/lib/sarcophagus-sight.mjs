// R508. Stereo measurements on original RGB only. The avatar and the
// 64 x 64 head rays are not evidence of an unobstructed view. Contrast
// is measured in the original grid; the other alignments only indicate
// sensitivity at its threshold. No renderer, scene edits or clock here.
// node tools/lib/sarcophagus-sight.mjs R507_EARLY DASH [HUSH]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hz,hash,sha,nav} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {interval} from './doorway-route.mjs';
import {pick} from './egress-read.mjs';
import {base,count,goal,handle,modes} from './sarcophagus-route.mjs';
import {inspect,prior,compare} from './sarcophagus-check.mjs';

const eq=assert.deepEqual,n=320;
const small=x=>+x.toFixed(6);
const between=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const pos=r=>[r.game.x,r.game.z];
const around=(a,b)=>(a-b+540)%360-180;
const stamp=r=>r.i===null?'end-'+(r.catch?.steps??3*hz):r.game.steps;
function stereo(a){
  eq(a.length,6*n*n);
  let sum=0;
  for(let k=0;k<a.length;k+=6*n)
    for(let x=k;x<k+3*n;x++)sum+=Math.abs(a[x]-a[x+3*n]);
  return sum/(n*n)/3;
}

// Count the footprint of the analytic head proxy separately from the
// full body. A visible leg at the bottom need not mean a cropped head.
// As with the main meter, intersect with the real on/off image. These
// are in-frame rays only, not a prediction about what lies outside it.
export function rim(normal,absent,runs,e,eye){
  eq([normal.length,absent.length],[6*n*n,6*n*n]);assert(eye===0||eye===1);
  let count=0,changed=0,bright=0,first=n,last=-1,prior=-1;
  const edge=[0,0,0,0],lit=[0,0,0,0];
  for(const [a,length] of runs){
    assert(a>prior&&Number.isInteger(a)&&length>0&&Number.isInteger(length)&&a+length<=n*n);
    prior=a+length;
    for(let id=a;id<prior;id++){
      const y=Math.floor(id/n),x=id%n,i=3*(2*n*y+n*eye+x);
      const dr=normal[i]-absent[i],dg=normal[i+1]-absent[i+1],db=normal[i+2]-absent[i+2];
      const signal=Number(dr!==0||dg!==0||db!==0);
      count++;changed+=signal;bright+=Number(Math.abs(dr+dg+db)>9);
      first=Math.min(y,first);last=Math.max(y,last);
      if(x===0){edge[0]++;lit[0]+=signal;}
      if(y===0){edge[1]++;lit[1]+=signal;}
      if(x===n-1){edge[2]++;lit[2]+=signal;}
      if(y===n-1){edge[3]++;lit[3]+=signal;}
    }
  }
  eq([count,changed,bright],[e.projected,e.inside,e.headStrong]);
  return {rows:count?[first,last]:null,projected:edge,changed:lit};
}

// Corner extents are a rounded bounding rectangle of the prompt board.
// Test the unrounded whole flag in both eyes. Even a positive rectangle
// intersection is at most a *possible* overlap, not an obscured pixel.
function words(v){
  const group=[],offscreen=[],coincident=[];
  let carried=0;
  for(const r of v.log.slice(count-1)){
    if(!r.prompt){eq(r.inside,null);continue;}
    const k=stamp(r);
    eq(r.inside.length,2);eq(r.lines.join(' | '),r.prompt);carried++;
    const clipped=r.inside.map(a=>!a.whole);
    for(const e of r.inside){
      if(!e.ahead)eq([e.across,e.down,e.whole],[null,null,false]);
      else{
        const [x,X]=e.across,[y,Y]=e.down;
        assert(x<=X&&y<=Y);
        if(e.whole)assert(Math.min(x,y)>=0&&Math.max(X,Y)<=1);
        else assert(Math.min(x,y)<=0||Math.max(X,Y)>=1);
      }
    }
    if(clipped.some(Boolean))offscreen.push([k,r.inside]);
    if(r.rays?.some(t=>t>0))coincident.push([k,r.rays]);
    const g=group.at(-1),state=[r.prompt,r.game.phase,clipped];
    if(!g||JSON.stringify(state)!==JSON.stringify(g.state))group.push({state,first:k,last:k,packets:1});
    else{g.last=k;g.packets++;}
  }
  return {carried,group,offscreen,coincident};
}

// Compare the grip anchor used by the hand to the swinging target,
// not to the centre of the door or the glove's visual surface.
export function grip({v,p}){
  eq(p.mode,'hush');
  const list=[],rest=pick(v,p.grasp-1);
  const h=nav.hides[16];eq([h.code,h.entry,h.name,h.ex,h.ey],['H17','noisy','Upright sarcophagus',...goal]);
  const samples=interval(p.grasp-1,p.request);
  for(const k of samples){
    const r=pick(v,k),c=r.cur;
    eq([c.kind,c.given,c.rest,c.way],['shut',true,handle,[0,0,-1]]);
    eq([c.held,c.spent,r.controls.left.buttons[1]],[k>=p.grasp,k===p.request,Number(k>=p.grasp)]);
    eq(pos(r),pos(rest));eq(c.need,XR.way.pull);
    const span=2*XR.way.aside;
    const lateral=span-Math.sqrt(span**2-c.d**2);
    assert(Math.abs(Math.abs(c.handle[0]-handle[0])-lateral)<1e-8);
    assert(Math.abs(c.handle[2]-handle[2]+c.d)<1e-8);
    const miss=between(r.hand,c.handle);
    assert(miss<XR.way.grip);
    list.push([k,c.d,miss,r.near,r.edgeShown,r.hand,c.handle]);
  }
  const frames=v.log.slice(count).filter(r=>r.game.phase==='entering');
  const to=[h.x,h.y],from=pos(rest);
  const travel=between(from,to);
  let last=from,longest=0,length=0,remaining=travel;
  for(const [i,r] of frames.entries()){
    eq([r.game.steps,r.controls.n],[p.begin+i,1]);
    const next=pos(r),distance=between(next,last),left=between(next,to);
    assert(left<=remaining+1e-9);
    longest=Math.max(longest,distance);length+=distance;remaining=left;last=next;
  }
  eq(last,to);eq(pos(pick(v,p.hidden)),last);
  assert(Math.abs(travel-length)<1e-8&&longest<.02);
  const approach=pick(v,p.arrive);
  return {take:p.grasp,entry:p.request,samples:list.length,fingerprint:hash(list),
    prompt:rest.prompt,offered:rest.cur.code,maximum:Math.max(...list.map(t=>t[2])),
    start:list[1],oneShort:list.at(-2),atThreshold:list.at(-1),
    atDoor:between(goal,pos(approach)),from,to,travel,longest,steps:frames.length};
}

export function aim({v,p}){
  const spans=[];
  for(const r of v.log.slice(count-1)){
    if(r.phase!=='night'||r.game.phase!=='free'||r.game.steps>p.arrive)continue;
    const k=r.game.steps;
    const yaw=r.game.yaw,pitch=r.game.pitch;
    assert(Math.abs(around(yaw,r.head.yaw))<1e-4&&Math.abs(pitch-r.head.pitch)<1e-4);
    const e=r.actors[2],d=[e.x-r.game.x,e.z-r.game.z],bearing=Math.atan2(-d[0],-d[1])*180/Math.PI;
    spans.push([k,small(yaw),small(pitch),small(around(bearing,yaw)),e.mode,r.rays]);
  }
  eq(spans[0][0],base);
  const turned=spans.find(a=>a[0]===base+32);
  assert(turned&&Math.abs(around(turned[1],spans[0][1]))>120);
  return {from:spans[0],aligned:turned,through:spans.at(-1),path:hash(spans),
    firstRay:spans.find(a=>a[5]?.every(Boolean))?.[0]??null};
}

export async function meter(q){
  const {v,dir,p,photos,view}=q;
  eq(v.eye,n);
  const rows=[],counts={};
  for(const [i,s] of v.shots.entries()){
    const r=v.log[s.index],shot=photos[i],a=view.rows[i],frame=v.displays[s.index];
    const [normal,absent,repeat]=await unpack(s,f=>read(join(dir,f)),n);
    eq([a.label,a.time,frame.unlike,shot.rgb],[s.label,r.clock-v.log[2].clock,stereo(normal),sha(normal)]);
    const phase=r.phase==='night'?r.game.phase:r.phase;
    const x={label:a.label,step:s.step,clock:a.time,phase,rule:r.t,actor:shot.actor,
      beam:r.torch.on,black:a.black,mean:a.mean};
    if(absent){
      assert(normal.equals(repeat));eq(s.frames.map(f=>f.mask),[false,true,false]);
      const {eyes}=shot;eq(eyes.length,2);
      const both=fn=>eyes.every(fn);
      const has=eyes.some(e=>e.changed!==0);
      eq(has,!normal.equals(absent));
      const scope=has?sensitivity(normal,absent,n,eyes.map(e=>e.grid)):null;
      x.eyes=eyes.map((e,j)=>({
        projected:e.projected,raw:e.changed,inside:e.inside,headStrong:e.headStrong,box:e.box,
        rim:rim(normal,absent,s.head[j],e,j),
        squares:e.grid.changed,delta:e.grid.meanDifference,clears:e.grid.clears,
        alignments:scope?.[j].originsClearing??0
      }));
      x.both=both(e=>e.changed>0);
      x.projected=both(e=>e.projected>0);
      x.head=both(e=>e.inside>0);
      x.clears=both(e=>e.inside>0&&e.grid.clears);
      x.stable=x.clears&&scope.every(g=>g.originsClearing===16);
      eq([a.signal,a.head,a.clears],[x.both,x.head,x.clears]);
      if(a.black)assert(!has);
    }else assert(!shot.eyes&&(phase==='title'||a.black));
    const c=counts[phase]??={total:0,black:0,compared:0,projected:0,both:0,head:0,clears:0,stable:0};
    c.total++;c.compared+=Number(!!absent);
    for(const k of ['black','projected','both','head','clears','stable'])if(x[k])c[k]++;
    rows.push(x);
  }
  const active=rows.filter(x=>x.phase==='free');
  const first=active.find(x=>x.clears),last=active.findLast(x=>x.clears);
  const viewTime=x=>x&&{k:x.step,rule:x.rule,before:v.interruption?v.interruption.step-x.step:null};
  const passes=rows.filter(x=>x.clears).map(x=>x.label);
  const borderline=rows.filter(x=>x.eyes&&x.eyes.some(e=>e.alignments!==0&&e.alignments!==16)).map(x=>x.label);
  const atRim=rows.filter(x=>x.eyes?.some(e=>e.rim.changed.some(Boolean))).map(x=>x.label);
  return {rows,summary:{mode:p.mode,proof:hash(q.proof),eyes:hash(rows),counts,
    passes,borderline,atRim,first:viewTime(first)??null,last:viewTime(last)??null,
    pose:aim(q),words:words(v),grip:p.mode==='hush'?grip(q):null}};
}

export function duo(a,b){
  const paired=compare(a,b);
  const samples=[];
  const until=a.v.interruption.i;
  for(const [i,r] of a.v.log.entries()){
    if(i<count-1||i>until)continue;
    const z=b.v.log[i];
    eq([r.controls.head,r.controls.right,r.controls.left.axes,r.game.steps],
       [z.controls.head,z.controls.right,z.controls.left.axes,z.game.steps]);
    if(r.phase==='night')eq([r.head.yaw,r.head.pitch,r.head.roll],[z.head.yaw,z.head.pitch,z.head.roll]);
    const common=a.v.shots.find(s=>s.index===i);
    if(common){
      const other=b.v.shots.find(s=>s.index===i);assert(other);
      samples.push([r.game.steps,common.label,other.label,r.t,z.t,small(between(pos(r),pos(z)))]);
    }
  }
  eq(samples[0].at(-1),0);assert(samples.at(-1).at(-1)>0);
  return {paired,samples};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [ref,...dirs]=process.argv.slice(2),source=prior(ref),kept=[];
  assert(dirs.length&&dirs.length<=modes.length);
  for(const [i,d] of dirs.entries()){
    const q=await inspect(modes[i],d,source),result=await meter(q);
    kept.push(q);console.log('Summary',JSON.stringify(result.summary));
    for(const r of result.rows)console.log('RGB',modes[i],JSON.stringify(r));
  }
  if(dirs.length===2)console.log('Paired',JSON.stringify(duo(...kept)));
}
