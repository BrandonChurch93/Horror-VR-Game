// R603. One memory-only candidate from Play. Compile the unchanged
// client, replace one response, run exactly the early inputs. No extra
// clicks or animation for this fold. Never write to public or data.
// node tools/lib/trolley-fold-test.mjs pin | capture NEW | read PASS NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {byName} from './static-night-package.mjs';
import {hash,sha} from './listener-walk.mjs';
import {candidate} from './passage-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {apart,contrast} from './xr-booth-meter.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {fold,check,SOURCE,GRIP,NODE} from './trolley-fold.mjs';
import {capture,itinerary,observer,layers,load} from './trolley-pass-live.mjs';
import {tracking,packets} from './trolley-pass-check.mjs';
import {pictures} from './trolley-pass-eyes.mjs';

const eq=assert.deepStrictEqual,room='rooms/corridor.glb';
const changed='b4681ea66d8a0817ececde40fd01a22e4491696d5f13254ed3906b1a59935119';
const manifest=files=>hash([...files].sort(byName).map(([name,f])=>{
  eq(sha(f.b),f.hash,name);
  return [name,f.b.length,f.hash,f.type];
}));
function unchanged(){eq(sha(read('public/'+room)),SOURCE);}
export function variant(stock){
  const {files:old,summary:base}=stock;
  unchanged();
  eq([old.size,manifest(old),JSON.parse(read('data/rooms.json')).corridor.file,NODE],[132,base.manifest,room,layers.hem]);
  const src=old.get(room),raw=fold(src.b),b=Buffer.from(raw);
  eq([sha(src.b),src.hash,src.b.length,b.length,sha(b)],[SOURCE,SOURCE,342932,344728,changed]);
  assert(b.buffer!==src.b.buffer&&Buffer.from(fold(src.b)).equals(b));
  const guide=check(src.b,raw);
  assert.throws(()=>fold(b));
  const files=new Map(old);
  files.set(room,{b,hash:changed,type:src.type});
  eq([...files].filter(([k,f])=>!f.b.equals(old.get(k).b)).map(([k])=>k),[room]);
  const summary={...base,control:base.manifest,manifest:manifest(files),copy:{room,original:SOURCE,changed}};
  assert.notEqual(summary.control,summary.manifest);
  eq(manifest(old),base.manifest);
  return {...stock,files,summary,guide};
}

function matched(a,b){
  eq(a.plan.rows,b.plan.rows);eq(a.plan.timeline,b.plan.timeline);
  for(const k of ['iwer','query','eye','commands','locator','script','card','version',
      'stop','device','before','first','beats','final','interruption'])eq(a.v[k],b.v[k],k);
  eq([a.v.mode,b.v.mode,b.v.downloaded],['pass','fold',changed]);
  eq(a.v.summary.manifest,b.v.summary.control);
  eq([a.v.log.length,b.v.log.length],[150,150]);
  const normalise=v=>v.log.map(({count,clock,...rest})=>({...rest,clock:clock-v.log[2].clock}));
  // The two picture counters differ because there are fewer diagnostic
  // redraws. packets() checks both against their own schedules.
  const left=normalise(a.v),right=normalise(b.v);
  // The glove model can finish loading on either of the two title
  // displays. Never mask a difference in the hand inputs or in play.
  const startup=[];
  const title=({gloves,drawn,draws:{canvas,...draws},fit:{lowest:{left,...lowest},curls:{right,...curls},...fit},...rest},next)=>{
    eq([rest.phase,rest.game.steps,rest.pulses,next.phase,next.gloves],['title',0,0,'title','gloves']);
    assert(gloves==='blocks'||gloves==='gloves');eq(drawn.drawn,gloves);
    if(gloves==='blocks'){
      eq([canvas,drawn.torchInHand,right],[64,null,[.45,1]]);
      eq([left,...drawn.end].map(x=>+x.toFixed(4)),[1.1675,23.2,1.242,37.755]);
    }else{
      eq([canvas,left,right,drawn],[62,next.fit.lowest.left,next.fit.curls.right,next.drawn]);
    }
    startup.push({gloves,canvas,left,right,drawn});
    return {...rest,draws,fit:{...fit,lowest,curls}};
  };
  eq(title(left[0],left[1]),title(right[0],right[1]),'title input');
  for(let i=1;i<left.length;i++)eq(left[i],right[i],'display '+i);
  return {startup,shown:hash(left.slice(1)),beats:hash(a.v.beats),inputs:a.v.commands};
}

async function compare(control,trial,stock,copy){
  const a=load(control,'pass'),b=load(trial,'fold');
  const net=[network(a.v,stock),network(b.v,copy)];
  eq(net[0],net[1]);
  const timing=[a,b].map(({v,plan})=>packets(v,plan));
  eq(timing.map(t=>[t.issued,t.end-t.origin,t.photos]),[[150,6015,22],[150,6015,11]]);
  const checks=t=>[tracking(t.v,t.plan),rawGrips(t.v,t.plan)];
  eq(checks(a),checks(b));
  const same=matched(a,b);
  const edited=structuredClone(b);
  edited.v.log[115].pulses++;
  assert.throws(()=>matched(a,edited),/display 115/);
  const early=structuredClone(b);
  early.v.log[1].fit.curls.right[0]=0;
  assert.throws(()=>matched(a,early),assert.AssertionError);
  const {summary,views}=await pictures(b.v,b.plan,trial);
  const n=a.v.eye,results=[];
  for(const q of views){
    const s=a.v.shots.find(s=>s.label===q.label),u=b.v.shots.find(s=>s.label===q.label);
    eq([s.step,s.index,s.head,s.parts],[u.step,u.index,u.head,u.parts]);
    eq([s.display.identical,u.display.identical,q.matches],[true,true,true]);
    const frames=async (dir,s)=>{
      const [x,y,z]=await unpack(s,f=>read(join(dir,f)),n);
      assert(x.equals(z));eq(s.frames.map(f=>f.mask),[false,true,false]);
      return [x,y];
    };
    const [x,y]=await frames(control,s),[z,w]=await frames(trial,u);
    const diff=apart(z,x,n),blocks=contrast(z,x,n),eyes=[];
    // Keep the native samples, not just JPEGs or a threshold. Check
    // separately if the same part of the actor image changed.
    for(const e of [0,1]){
      let any=0,maximum=0,actor=0;
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        const k=3*((2*j+e)*n+i);let d=0,delta=0;
        for(let c=k;c<k+3;c++){
          d=Math.max(d,Math.abs(z[c]-x[c]));
          delta=Math.max(delta,Math.abs((x[c]-y[c])-(z[c]-w[c])));
        }
        if(d)any++;
        if(delta)actor++;
        maximum=Math.max(d,maximum);
      }
      eyes.push({any,maximum,actor,strong:diff[e].changed,bounds:diff[e].bounds,
        blocks:blocks[e].changed,mean:blocks[e].meanDifference,clears:blocks[e].clears});
    }
    const r=b.v.log[u.index];
    if(q.step===4792){
      eq([r.cur.code,r.cur.held,r.pulses,r.cur.kind],['H9',true,1,'take']);
      assert(GRIP.every((g,i)=>Math.abs(g-r.hand[i])<2e-6));
    }
    const entry={step:q.step,t:q.t,eyes,rgb:[sha(x),sha(z)]};
    console.log('Compared fold',JSON.stringify(entry));results.push(entry);
  }
  return {...same,net,summary,control:a.visit,trial:b.visit,frames:hash(results),manifest:copy.summary.manifest};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,one,two,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['pin','capture','read'].includes(op));
  eq([!!one,!!two],[op!=='pin',op==='read']);
  const stock=await candidate();
  try{
    const copy=variant(stock),c=itinerary('pass'),p=itinerary('fold');
    // Observer source includes its settings. Only photo marks and the
    // redundant layer pass may differ; even the suppressed draws match.
    const source=t=>{
      const code=observer(t),suffix=JSON.stringify(t.payload)+')';
      assert(code.endsWith(suffix));
      return code.slice(0,-suffix.length);
    };
    eq([p.commands,p.rows,p.timeline,source(p)],[c.commands,c.rows,c.timeline,source(c)]);
    const settings=({liveAt,marks,inspect,...rest})=>rest;
    eq(settings(p.payload),settings(c.payload));
    eq(sha(observer(p)),'73c33a039062042313d75369edf3693e782ff26137d986c5a50b2baf4fed0148');
    console.log('Pinned fold',JSON.stringify(copy.summary),sha(observer(p)),hash(copy.guide));
    if(op==='capture')await capture('fold',one,copy);
    if(op==='read')console.log('Checked fold',JSON.stringify(await compare(one,two,stock,copy)));
  }finally{if(op!=='capture')stock.site.clean();unchanged();}
}
