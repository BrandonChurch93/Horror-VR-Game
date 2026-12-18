// QA 8: compare the flat browser visits *after* noise-live read has
// verified each against its independent input and audio prediction.
// node tools/lib/noise-witness.mjs PAIRS AUDIO VISITS [out/work/REPORT.json]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {Matrix4,Vector3} from 'three';
import {sha,digest,game,tree,js} from './locker-night.mjs';
import {close,distance,name} from './noise-route.mjs';
import {relevant} from './noise-speakers.mjs';

const [pairs,audio,root,out]=process.argv.slice(2),eq=assert.deepEqual;
const load=file=>JSON.parse(read(file)),hash=p=>sha(read(p));
const study=hash(pairs),schedule=hash(audio),{pin,rows}=load(pairs),bank=load(audio);
eq([pin.game,pin.tree,pin.js,bank.pin,bank.pairs],[game,tree,js,pin,study]);
const titles=['N10-throw','N27-lure','N8-lure','N18-knock'];
const visits=[],records={},seen=new Set(),counts={callbacks:0,commands:0,photos:0,requests:0,priorDrops:0};
const keys=new Map(Object.entries(bank.index).map(([k,b])=>[digest(b),k]));
const frame=(v,label)=>v.frames.find(x=>x.label===label).state;
const few=(a,b)=>{eq(a.length,b.length);a.forEach((v,i)=>close(v,b[i]));};
function take(base,r,on){
  const id=base+(on?'-on':'-off'),raw=read(join(root,id+'.json.gz')),v=JSON.parse(gunzipSync(raw));
  const {header:h,trace:t,native:n,facts}=v;
  eq([h.id,h.pin,h.pairs,h.audio,v.script,h.query,h.size,v.errors],
    [id,pin,study,schedule,js,{mode:'live',tier:'quest',seed:r.window.seed},{width:1280,height:720},[]]);
  eq(v.requests.filter(q=>q.status!==200).map(q=>[q.key,q.status]),[['assets/bank.js',404]]);
  eq([facts.steps,facts.earSteps,t.rules.length],Array(3).fill(v.frames.at(-1).state.audio.steps));
  eq([facts.context,facts.dropped],['running',frame(v,'ready').audio.dropped]);
  const voices=n.starts.flatMap(e=>{
    const key=keys.get(digest(n.buffers[e.buffer]));
    return key?[{key,id:e.id,buffer:e.buffer,when:e.args[0],step:e.step,loop:e.loop}]:[];
  });
  const registered={};
  for(const {key} of voices)registered[key]=(registered[key]??0)+1;
  eq(registered,relevant(facts.played));eq(registered,bank.rows.find(a=>a.id===base&&a.on===on).played);
  eq(frame(v,'sound').audio.played,registered);
  eq(frame(v,'ready').audio.played,{});
  if(!on)eq([voices,t.signal,frame(v,'answer').mode],[[],[],'patrol']);
  for(const {path,hash:expected} of v.frames.filter(x=>x.path)){
    assert(!seen.has(path));seen.add(path);eq(hash(join(root,path)),expected);counts.photos++;
  }
  counts.callbacks+=t.rules.length;counts.commands+=v.frames.at(-1).state.k;
  counts.requests+=v.requests.length;counts.priorDrops+=facts.dropped;
  records[id]=sha(raw);
  return {v,voices,note:{events:t.events,voices,commands:v.frames.at(-1).state.k,callbacks:t.rules.length,
    late:facts.lateSteps,priorDrops:facts.dropped,signals:t.signal.length,requests:v.requests.length}};
}
function objectCenter(s){
  const [x,y,z]=s.pose,mid=[x,y+s.item.tall/2,z];
  if(s.hand)few(s.hand.at,mid);
  const p=new Vector3(...mid).applyMatrix4(new Matrix4().fromArray(s.camera).invert())
    .applyMatrix4(new Matrix4().fromArray(s.projection));
  assert(p.z>=-1&&p.z<=1);
  const [w,h]=s.viewport;
  return [(1+p.x)*w/2,(1-p.y)*h/2];
}
for(const base of titles){
  const r=rows.find(q=>name(q.f)===base),a=take(base,r,true),b=take(base,r,false);
  const v=a.v,q=b.v,s=label=>frame(v,label),off=label=>frame(q,label);
  const item={base,seed:r.window.seed,ready:s('ready').k,hit:s('sound').t,answer:s('answer').t,
    finish:s('answer').phase,mode:s('answer').mode,active:a.note,quiet:b.note};
  eq([item.hit,item.answer,item.mode],[r.window.time,r.end,r.mode]);
  eq([s('sound').mode,s('sound').goal,s('sound').by],['hunt',r.goal,r.byPlayer]);
  eq([s('ready').mode,off('ready').mode],['patrol','patrol']);
  eq([v.header.turn,v.header.hit,v.header.arrive],[q.header.turn,q.header.hit,q.header.arrive]);
  const pre=v.trace.rules.filter(x=>x[0]<item.ready);
  eq(pre,q.trace.rules.slice(0,pre.length));
  for(const label of ['ready','sound','incoming','near','answer']){
    const x=s(label),y=off(label);
    eq([x.k,x.t],[y.k,y.t]);few(x.face,y.face);
    if(x.phase==='night'){few(x.camera,y.camera);few(x.projection,y.projection);}
  }
  item.atAnswer=[s('answer'),off('answer')].map(x=>distance(x.at,r.source));
  const j=v.trace.rules.findIndex(x=>x[1]===r.closest.t);
  // A patrol can pass closer to the bell on the way to its target than
  // when it reaches the target. Measure that sample, not the final mode.
  assert(j>=0);eq(v.trace.rules[j][16],r.closest.node);
  const nearest=v.frames.find(x=>x.state.t===r.closest.t);
  assert(nearest);few(nearest.state.at,r.closest.at);
  few(off(nearest.label).at,r.closest.empty);
  item.closest={label:nearest.label,t:r.closest.t,distances:[r.closest.near,r.closest.quiet]};
  const cues=v.trace.pulses.filter(e=>e.cues.length);eq(cues[0].cues,r.route.cues);
  eq(cues[0].t,r.window.time);eq(q.trace.pulses.filter(e=>e.cues.length),[]);
  if(base==='N10-throw'){
    const h=s('held'),f=s('first'),l=s('floor');
    eq([h.k+1,h.camera,h.projection],[f.k,f.camera,f.projection]);
    eq([h.item.drawn,h.hand.carries,f.item.air,l.item.drawn,l.item.pieces.as],
      ['in the hand','N10',true,'broken','shape']);
    eq([off('first').item.drawn,off('answer').item.drawn],['in the hand','in the hand']);
    few(h.pose.slice(0,3),r.release.held);few(f.pose.slice(0,3),r.release.first);
    few(l.item.pieces.at,r.release.last);
    const held=objectCenter(h),first=objectCenter(f);
    item.release={held,first,projectedPixels:distance(held,first),originGap:r.release.gap,
      before:h.k,after:f.k,floor:l.k,signal:s('sound').k};
    eq(a.note.events.filter(e=>e[0]==='mousedown').map(e=>[e[2],e[3]]),[[true,item.ready],[true,h.k]]);
    eq(b.note.events,a.note.events.slice(0,2));
  }else if(base==='N18-knock'){
    eq([a.note.events,b.note.events],[[],[]]);
    eq([s('ready').item.drawn,s('sound').item.drawn,off('sound').item.drawn],['standing','fallen','standing']);
    eq([s('answer').phase,off('answer').phase,v.end.caughtBy],['caught','night','listener']);
    few(item.atAnswer,[r.closest.near,r.closest.quiet]);
    const steps=tr=>tr.rules.flatMap(t=>t.at(-1).filter(e=>e.what==='steps').map(e=>[t[1],e]));
    eq(steps(v.trace),steps(q.trace));item.walks=steps(v.trace).length;
    item.graph=r.graph;item.withinTwo=r.withinTwo;
  }else{
    eq(a.note.events.map(e=>e.slice(0,4)),[['keydown','KeyE',true,item.ready],['keyup','KeyE',true,item.ready+1]]);
    eq(b.note.events,[]);
    if(base==='N27-lure'){
      const [first,second]=a.voices;
      if(second){
        assert(first.id!==second.id);
        eq([first.key,first.buffer,first.when,first.step],[second.key,second.buffer,second.when,second.step]);
      }
    }else{
      const first=a.voices.find(e=>e.loop);
      eq([s('last').audio.loop,s('over').audio.loop,off('over').audio.loop],[true,false,false]);
      item.loop={start:first.step,stop:v.native.stops.find(e=>e.id===first.id).step,seconds:s('over').t-item.hit};
      eq(item.loop.stop-item.loop.start,v.trace.signal.length);
    }
  }
  visits.push(item);console.log(base,JSON.stringify(item));
}
const result={pin,study,schedule,root,records,visits,counts};
console.log('total',JSON.stringify(counts),'digest',digest(result));
if(out){
  eq(dirname(resolve(out)),resolve('out/work'));
  const body=JSON.stringify(result)+'\n';write(out,body,{flag:'wx'});console.log('file',sha(body));
}
