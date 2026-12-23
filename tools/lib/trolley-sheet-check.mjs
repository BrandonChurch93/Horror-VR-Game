// R616. Compare two light states on each build, then the two original
// title-to-cover routes on both builds. Read original live eyes, not JPGs.
// See FLOWS.md. The old and new run must each have its own file receipt.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {apart} from './xr-booth-meter.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {reopen,room,stock,wheel} from './trolley-sheet-build.mjs';
import {load} from './trolley-sheet-live.mjs';
import {load as right,manifest} from './trolley-right-live.mjs';
import {packets,grip,entry,receipts} from './trolley-right-check.mjs';
import {pictures} from './trolley-right-eyes.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {tracking} from './trolley-pass-check.mjs';
import {rawGrips} from './tree-xr-device.mjs';
sharp.concurrency(1);sharp.cache(false);
const eq=assert.deepStrictEqual;
const keys=['unlit','lit'],modes=['early-retry','late-retry'];
const marks=[4718,4760,4781,4792],n=640;
const equal=(a,b,label)=>eq(hash(a),hash(b),label);
const counts=(a,b)=>apart(a,b,n).map(q=>q.changed);

export function packages(file){
  const lines=read(file,'utf8').split('\n');
  const one=k=>{const a=lines.filter(s=>s.startsWith(k+' '));eq(a.length,1);return JSON.parse(a[0].slice(k.length+1));};
  const a=one('Stock receipt'),b=one('Trial receipt');
  eq(a.summary.manifest,manifest);eq(b.summary,one('Pinned package'));
  assert.notEqual(b.summary.manifest,manifest);
  const prev=reopen(a,a.summary),next=reopen(b,b.summary);
  eq([prev.files.get(room).hash,next.files.get(room).hash],[stock,wheel]);
  const others=p=>p.rows.filter(([name])=>![room,p.summary.asset,'index.html'].includes(name));
  eq(others(a).length,129);eq(others(a),others(b));
  return {old:prev,new:next};
}
function check(item,b,prior=false){
  const {v,p}=item;
  eq(network(v,b),{requests:123,distinct:122});
  eq(v.requests.filter(z=>z.key===room).map(z=>z.hash),[b.files.get(room).hash]);
  if(!prior)eq(v.downloaded,b.files.get(room).hash);
  eq([v.before,v.first.seed,v.first.night,v.first.player.room,v.first.step,v.first.brain,v.first.faults],
    [{phase:'title',night:0},20,1,'office',0,null,[]]);
  eq(v.device,'Meta Quest 3');eq(v.eye,n);eq(v.commands,hash(p.rows));
  rawGrips(v,p);tracking(v,p);
}
// The time already spent on the title before starting the script is not
// fixed. Compare every subsequent tick relative to the start trigger.
function comparePlay(a,b){
  for(const k of ['card','version','iwer','mode','commands','program','query','first','final','beats'])equal(a[k],b[k],k);
  const relative=v=>{
    const origin=v.log[2].clock;
    const log=v.log.map(({draws,clock,...q},i)=>{
      // One run may still have temporary models on the title while
      // the hand files finish loading. Never omit an in-game hand.
      if(i<2){eq(q.phase,'title');delete q.gloves;delete q.drawn;delete q.fit;}
      return {...q,clock:clock-origin};
    });
    const hit=v.interruption;
    return {log,hit:hit?{...hit,clock:hit.clock-origin}:hit};
  };
  const x=relative(a),y=relative(b);
  eq(x.hit,y.hit);eq(x.log.length,y.log.length);
  for(const [i,r] of x.log.entries()){
    if(hash(r)!==hash(y.log[i])){
      const diff=Object.keys({...r,...y.log[i]}).filter(k=>JSON.stringify(r[k])!==JSON.stringify(y.log[i][k]));
      assert.fail(a.mode+' changed at packet '+i+': '+diff.join(','));
    }
  }
  return {packets:x.log.length,callbacks:a.beats.length,track:hash(a.beats),play:hash(x),final:hash(a.final)};
}
export async function short(item,b){
  check(item,b);const {v,p,dir,visit}=item;
  const on=v.mode==='lit',origin=v.log[2].clock;
  eq([v.log.length,v.shots.length,v.beats.length,v.interruption,v.final.t,v.final.result],[118,4,320,null,79.75,null]);
  eq(v.log.map(r=>r.controls),p.rows);
  const files=new Set(['visit.json.gz','observations.json.gz']),images=new Map(),views=[];
  const get=f=>{
    assert(!files.has(f));files.add(f);const path=join(dir,f);eq(realpathSync(path),resolve(path));return read(path);
  };
  let count=v.log[0].count,total=-60;
  for(const [i,r] of v.log.entries()){
    const step=r.game.steps;total+=p.rows[i].n;
    eq([r.i,r.phase,r.tier,r.light,r.source,r.views,r.seen,r.present,r.wish.hands,r.clock-origin,r.count],
      [i,i<2?'title':'night','quest','left','VR sticks and hands',2,'visible',true,2,total,count++]);
    eq([step,r.nightSteps,r.asked],[0,0,0].map(()=>Math.max(0,total)));
    eq([r.draws.omit,r.draws.error,r.draws.canvas>0],[p.omit.includes(i),0,!p.omit.includes(i)]);
    eq(r.controls.left.buttons[0],+(i===2||i===4||(on&&step===4715)));
    if(step>=2)eq([r.game.torch,r.torch.on],[on&&step>=4715,on&&step>=4715]);
    eq(r.pulses,+(step>=4792));
    if(!marks.includes(step))continue;
    const s=v.shots[views.length];
    eq([r.prompt,r.edge.code,r.edge.open,r.edge.held,r.gloves,r.game.phase],
      ['Right grip on the edge: hide in here (Trolley under a dust sheet)','H9',true,step===4792,'gloves','free']);
    eq([s.index,s.step,s.clock,s.label,s.display.identical,s.display.frame],[i,step,r.clock,'step-'+step,true,r.count]);
    eq(s.trolley,{room:'corridor',shape:'trolley',parts:['corridor_trolley__plaster'],shown:true});
    eq(s.frames.map(f=>f.mask),[false,'trolley',false]);
    for(const f of s.frames){
      eq([f.frame,f.draws.error,f.head,f.rig,f.torch,f.veil,f.hide,f.catch,f.words,f.edge],
        [count++,0,r.head,r.rig,r.torch,r.veil,r.hide,r.catch,r.lines,r.edge]);
    }
    const [shown,out,again]=await unpack(s,get,n);
    eq([0,1].map(j=>gl(shown,n,j)),s.display.gl);assert(shown.equals(again));
    const diff=counts(shown,out),draws=s.frames.map(f=>f.draws.canvas);
    assert(diff.every(d=>d>0));assert(draws[0]===draws[2]&&draws[0]>draws[1]);
    images.set(step,{shown,out});views.push({step,shown:sha(shown),out:sha(out),diff,draws});
  }
  eq([...images.keys()],marks);eq([...files].sort(),readdirSync(dir).sort());
  return {v,images,brief:{mode:v.mode,visit,header:hash(v.summary),track:hash(v.beats),views}};
}
export async function pair(prefix,file){
  const packs=packages(file),pairs={};
  for(const [name,b] of Object.entries(packs)){
    const group=pairs[name]={};
    for(const key of keys){
      const a=load(prefix+'-'+name+'-'+key,key,b.summary);
      group[key]=await short(a,b);
      console.log('Lighting',name,JSON.stringify(group[key].brief));
    }
    const lit=group.lit.v,off=group.unlit.v;
    const both=structuredClone(lit.log.map(q=>q.controls));
    const changed=lit.log.findIndex(r=>r.game.steps===4715);
    eq(both[changed].left.buttons[0],1);both[changed].left.buttons[0]=0;
    eq(both,off.log.map(q=>q.controls));
    const pose=v=>v.log.filter(r=>r.i>=2).map(r=>[r.head,r.rig,r.hand,r.raw,r.edge,r.pulses,r.prompt,r.game.steps]);
    equal(pose(lit),pose(off),'different head, grip or step with light');
  }
  const result=[];
  for(const mode of keys){
    const a=pairs.old[mode],b=pairs.new[mode],play=comparePlay(a.v,b.v),samples=[];
    for(const k of marks){
      const orig=a.images.get(k),trial=b.images.get(k);
      assert(orig.out.equals(trial.out),'scene with trolley removed changed '+mode+'/'+k);
      const changed=counts(trial.shown,orig.shown);
      assert(changed.every(d=>d>0));
      samples.push({k,changed});
    }
    result.push({mode,play,samples});
  }
  for(const name of ['old','new'])for(const k of marks){
    const {lit,unlit}=pairs[name];
    const on=lit.images.get(k),off=unlit.images.get(k);
    const beam=apart(on.shown,off.shown,n,[on.out,off.out]);
    console.log('Beam',name,k,JSON.stringify(beam.map(q=>[q.changed,q.overlap,q.distinct])));
  }
  console.log('Matched lighting',JSON.stringify(result));
  return pairs;
}

// The archived R615 walk is the control. Do not silently apply a new
// package receipt to it or call a new, differently timed walk the control.
const controls=[
  '36350a01f7060ca94efbcf1fc903f452b7a6c35de2fe4b179123ef260545976b',
  '434e34c214e1e12ba9156b3e696a69431676f353283a64d5716e9eaadc8d42e9'
];
const eyes=[
  '05c3f63c1ef686ccc16930c55683e33ec6eaa3a1307c3711e224db55554402c5',
  'ad34573fae6a7752fb8394c174a291a769ff0d79af51a7d6ddefd5c383ce14cc'
];
export async function route(item,pkg,rec,prior=false){
  const {v,p,visit}=item,idx=modes.indexOf(v.mode);assert(idx>=0);
  const late=idx===1;
  check(item,pkg,prior);
  if(prior)eq(visit,controls[idx]);else assert.notEqual(visit,controls[idx]);
  const g=rec.find(r=>r.mode===p.source.mode&&r.wait===p.opts.leave);assert(g);
  const timing=packets(v,p),contact=grip(v,p,g),hide=entry(v,p,g);
  eq([timing.issued,timing.tail,timing.omitted,timing.photos,timing.redraws],
     late?[134,13,56,28,79]:[150,0,54,18,59]);
  eq([v.beats.length,v.final.t,v.final.result?.caughtBy??null,hide.first,contact.use],
     late?[336,83.75,'lamp',4998,[4912]]:[401,100,null,4878,[4792]]);
  const sees=v.beats.filter(x=>x.track[1].sees).map(x=>x.witness.t);
  eq(sees,late?[82.75,83]:[]);
  const knows=v.beats.find(x=>x.track[1].knows===8)?.witness.t??null;
  eq(knows,late?83.25:null);
  const {summary,views}=await pictures(item);
  eq(summary.matched,views.length);
  if(prior)eq(summary.records,eyes[idx]);
  const light=views.filter(q=>q.phase==='night'&&!q.black);
  assert(light.some(q=>q.step===hide.first&&q.body==='hidden'));
  return {item,views,proof:{summary,timing,contact,hide,sees,knows}};
}
// Preserve the signed RGB contribution from a whole figure. A grid pass
// alone can hide a loss at the head or in just one eye. A separate count
// reports changes to the background on the same displays.
async function inspectFigure(a,b,label){
  const frames=async x=>{
    const s=x.item.v.shots.find(q=>q.label===label);
    assert(s.display.identical);eq(s.frames[1].mask,true);
    const [on,off]=await unpack(s,k=>read(join(x.item.dir,k)),n);
    return {on,off};
  };
  const one=await frames(a),two=await frames(b);
  return [0,1].map(eye=>{
    let changed=0,old=0,now=0,lost=0,added=0,signal=0,figureRGB=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+eye)*n+x);
      let sum1=0,sum2=0,different=false,moved=false;
      for(let k=i;k<i+3;k++){
        const l=one.on[k]-one.off[k],r=two.on[k]-two.off[k];
        sum1+=l;sum2+=r;
        different ||= one.on[k]!==two.on[k];moved ||= l!==r;
      }
      const before=Math.abs(sum1)>9,after=Math.abs(sum2)>9;
      old+=+before;now+=+after;lost+=+(before&&!after);added+=+(!before&&after);
      signal+=+moved;changed+=+different;figureRGB+=+(before&&different);
    }
    return {changed,old,now,lost,added,signal,figureRGB};
  });
}
// A bearing is not a visibility result. Use the true head point and
// viewer yaw from each draw, not the direction of a rule-space actor.
export function bearing(v){
  const degrees=180/Math.PI,wrap=t=>Math.atan2(Math.sin(t),Math.cos(t))*degrees;
  const out=[];
  for(const r of v.log){
    if(!r.catch?.head||r.catch.steps>36)continue;
    const {x,y,z,yaw}=r.head,[X,Y,Z]=r.catch.head;
    const az=wrap(Math.atan2(x-X,z-Z)-yaw/degrees);
    const distance=Math.hypot(x-X,z-Z);
    eq([r.hide.on,r.veil.cut,r.caught.black],[false,0,false]);
    const s=v.shots.find(q=>q.index===v.log.indexOf(r));
    const projected=s.head.map(runs=>runs.reduce((n,[,len])=>n+len,0));
    assert([az,distance,Y-y].every(Number.isFinite));
    out.push({age:r.catch.steps,yaw,angle:az,distance,height:Y-y,projected});
  }
  return out;
}
export async function compareRoute(a,b){
  const old=a.item.v,v=b.item.v,mode=v.mode;
  const play=comparePlay(old,v);
  for(const k of ['contact','hide','sees','knows'])eq(a.proof[k],b.proof[k],mode+' '+k);
  const head=bearing(v);eq(head,bearing(old));
  const samples=[],losses=[];
  for(const [i,left] of a.views.entries()){
    const q=b.views[i];
    for(const k of ['index','label','step','shown','t','phase','body','age','cut','black','words','mode','pulses','grip','engaged','spent'])
      eq(q[k],left[k],mode+' '+q.label+' '+k);
    const same=q.liveRGB===left.liveRGB;
    const one={label:q.label,t:q.t,age:q.age,same,body:q.body,heads:q.heads,both:q.both};
    if(left.actor){
      const signal=await inspectFigure(a,b,q.label);
      one.signal=signal;
      for(const [e,s] of signal.entries()){
        const x=left.actor[e],y=q.actor[e];eq([s.old,s.now],[x.pixels,y.pixels]);
        eq(y.head,x.head);
        if(s.lost||x.pass&&!y.pass||x.headSignal>y.headSignal)
          losses.push({label:q.label,eye:e,previous:x,current:y,...s});
      }
    }else eq(q.actor,null);
    samples.push(one);
  }
  const changes=samples.filter(x=>!x.same).map(x=>x.label);
  const report={mode,play,old:a.proof.summary,trial:b.proof,changes,head,losses,samples};
  console.log('Route pair',JSON.stringify(report));
  eq(losses,[],mode+' reduced Lamplighter signal');
  eq(b.proof.summary.nightHeads,a.proof.summary.nightHeads);
  eq(b.proof.summary.lungeHeads,a.proof.summary.lungeHeads);
  assert(changes.includes('step-'+b.item.p.labels.take));
  assert(!changes.some(s=>/^end-(85|120|179)$/.test(s)));
  return report;
}
export async function long(prefix,file,prior,logic,selected=modes){
  const pkg=packages(file),rec=receipts(logic),reports=[];
  eq(new Set(selected).size,selected.length);
  for(const mode of selected){
    assert(modes.includes(mode));
    const a=await route(right(prior+'-'+mode,mode),pkg.old,rec,true);
    const b=await route(load(prefix+'-new-'+mode,mode,pkg.new.summary),pkg.new,rec);
    reports.push(await compareRoute(a,b));
  }
  console.log('Matched walks',reports.map(q=>q.mode).join(','),hash(reports));
  return reports;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [op,prefix,file,...extra]=process.argv.slice(2);
  if(op==='short'){eq(extra,[]);await pair(prefix,file);}
  else{
    eq(op,'long');const [prior,logic,...selected]=extra;
    await long(prefix,file,prior,logic,selected.length?selected:modes);
  }
}
