// R455. Run after noise-live read on both releases. Check that the ONLY
// change in the maker schedules is removal of the extra desk strike.
// Then pair pressed/quiet and original/repaired separately in live play.
// node tools/lib/ring-witness.mjs BEFORE_STEM AFTER_STEM BEFORE_VISITS AFTER_VISITS REPORT [read]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {packed,rung} from './comfort-release.mjs';
import {bundled} from './packed-bank-observe.mjs';
import {sha,digest} from './locker-night.mjs';
import {checkPCM,relevant} from './noise-speakers.mjs';
import {distance,origin,close,name} from './noise-route.mjs';

const [oldStem,newStem,oldRoot,newRoot,out,mode]=process.argv.slice(2);
const eq=assert.deepEqual,hash=p=>sha(read(p)),json=p=>JSON.parse(read(p));
for(const f of [oldStem,newStem,oldRoot,newRoot,out])eq(dirname(resolve(f)),resolve('out/work'));
eq(new Set([oldStem,newStem,oldRoot,newRoot,out]).size,5);assert(!mode||mode==='read');
const {dt,hand}=json('config/rules.json'),bell='lure.N27.start',radio='lure.N8';
const ids=['N27-lure-on','N27-lure-off','N8-lure-on','N8-lure-off','N27-repeat'];
const get=(v,key)=>v.frames.find(f=>f.label===key).state;
const strip=(v,fields)=>Object.fromEntries(fields.map(k=>[k,v[k]]));
const project=s=>strip(s,['k','t','torch','viewport','face','camera','projection','pose','prompt','print','phase']);
const point=s=>strip(s,['mode','at','goal','heardAt','by','body']);
function side(stem,root,release,per){
  const pairs=stem+'-route.json',audio=stem+'-audio.json',order=stem+'-order.json';
  const study=hash(pairs),schedule=hash(audio),{pin,rows}=json(pairs),bank=json(audio),orders=json(order);
  eq(strip(pin,['game','tree','js','manifest']),strip(release,['game','tree','js','manifest']));
  eq([bank.pin,bank.pairs,orders.pin,orders.source,orders.audio],[pin,study,pin,study,schedule]);
  eq([rows.length,bank.rows.length,orders.rows.length,bank.starts.length],[42,84,11,42+per]);
  const [lo,hi]=rows.filter(q=>q.f.kind==='lure').sort((a,b)=>a.f.i-b.f.i);
  eq([lo.f.code,hi.f.code],['N8','N27']);
  const [fallback,strike]=hi.route.cues;
  eq([origin(fallback),origin(strike)],[hi.snap,hi.source]);
  close(orders.gap,distance(hi.source,hi.snap));
  const hit={cue:bell,point:[0,...hi.source]},bare={cue:bell,point:[0,...hi.snap]};
  const at=id=>orders.rows.find(v=>v.id===id).actual;
  eq([at('as listed'),at('reversed'),at('start alone'),at('bare alone'),at('quiet')],
    [per===2?[bare,hit]:[hit],[hit],[hit],[bare],[]]);
  const first=hi.cal.time,last=first+hand.lureRest+hand.lure.N27;
  eq(orders.rolls.map(v=>[v.time,v.signals]),[[first,1],[last-dt,0],[last,1]]);
  const keys=new Map(Object.entries(bank.index).map(([k,b])=>[digest(b),k]));
  eq(keys.size,43);
  const records={},visits={},files=[],counts={requests:0,commands:0,callbacks:0,photos:0,priorDrops:0};
  const loaded={};
  for(const id of ids){
    const repeat=id==='N27-repeat',isBell=id.startsWith('N27'),on=!id.endsWith('off'),row=isBell?hi:lo;
    const path=id+'.json.gz',raw=read(join(root,path)),v=JSON.parse(gunzipSync(raw));
    const {header:h,trace:t,native:n,facts:f}=v;
    loaded[id]=v;files.push(path);records[id]=sha(raw);
    eq([h.id,h.pin,h.pairs,h.audio,h.size,h.query,v.version,v.script],
      [id,pin,study,schedule,{width:1280,height:720},{mode:'live',tier:'quest',seed:repeat?2:row.window.seed},bank.version,pin.js]);
    eq([v.errors,v.failed,v.workers],[[],[],[bundled]]);
    assert(v.requests.every(r=>r.status===200&&!r.rejected&&r.method==='GET'));
    eq(v.requests.filter(q=>q.key===release.asset).map(q=>q.hash),[release.js]);
    eq(v.requests.filter(q=>q.key===bundled).length,1);
    eq([f.context,f.missing,f.unknown,f.steps,f.earSteps],['running',[],[],t.rules.length,t.rules.length]);
    eq(f.dropped,get(v,'ready').audio.dropped);
    eq(t.screens,['night']);
    const voices=n.starts.flatMap(s=>{
      const b=n.buffers[s.buffer],key=keys.get(digest(b));
      if(!key)return [];
      checkPCM(b);eq([s.state,s.rate,s.loop],['running',1,key===radio]);
      return [{key,id:s.id,step:s.step,when:s.args[0],buffer:s.buffer,loop:s.loop}];
    });
    eq(new Set(voices.map(q=>q.id)).size,voices.length);
    const tally={};
    for(const q of voices)tally[q.key]=(tally[q.key]??0)+1;
    eq(tally,relevant(f.played));
    const expected=on?isBell?{[bell]:per*(repeat?2:1)}:{[radio]:1,[radio+'.start']:1}:{};
    eq(tally,expected);
    const interval=h.hit-h.base;
    eq(t.events.filter(q=>q[0]==='keydown').map(q=>q.slice(1,4)),
      (on?repeat?[h.base,h.arrive-2*interval,h.arrive-interval]:[h.base]:[])
        .map(k=>['KeyE',true,k]));
    const pulses=t.pulses.filter(q=>q.cues.length),signals=t.signal.map(q=>q.t);
    eq(signals,!on?[]:repeat?[first,last]:Array.from({length:hand.lure[row.f.code]/dt},(_,i)=>row.window.time+i*dt));
    eq(pulses.map(q=>q.t),signals);
    for(const q of voices){
      const s=pulses.find(x=>x.k===q.step);assert(s);
      eq(s.cues,row.route.cues);
      const same=voices.filter(x=>x.key===q.key&&x.step===q.step);
      eq(same.length,isBell?per:1);
      for(const x of same)eq([x.when,x.buffer],[q.when,q.buffer]);
    }
    const note={signals,voices,events:t.events,commands:v.frames.at(-1).state.k,callbacks:t.rules.length,
      rules:digest(t.rules),requests:v.requests.length,priorDrops:f.dropped,late:f.lateSteps};
    // The first packed radio-on capture predates the paced wait and
    // had no new drops. Keep it. For any paced visit check the endpoints
    // and elapsed wall time; no visit gets an exception for lost voices.
    const ready=get(v,'ready');
    for(const {state:s} of v.frames)if(s.k>=ready.k)eq(s.audio.dropped,ready.audio.dropped);
    if(v.wait){
      assert(repeat||!isBell);
      const {first,end,ms}=v.wait,hz=interval/dt;
      eq([first,end],[get(v,repeat?'first':'answer').k,get(v,repeat?'early':'last').k-30]);
      assert(end>first&&Number.isFinite(ms)&&ms>=(end-first)*1000/hz);
      note.wait={first,end,ms};
    }else if(repeat||!isBell)assert(release===packed&&on&&!isBell);
    if(repeat){
      note.repeat=['first','refused','again'].map(k=>[get(v,k).t,get(v,k).audio.played[bell]]);
      eq(note.repeat,[[first,per],[last-dt,per],[last,2*per]]);
      eq(voices.map(q=>q.step),pulses.flatMap(q=>Array(per).fill(q.k)));
    }else{
      eq(tally,bank.rows.find(x=>x.on===on&&x.id===name(row.f)).played);
      eq(get(v,'ready').audio.played,{});eq(get(v,'sound').audio.played,tally);
      if(!isBell&&on){
        const q=voices.find(x=>x.loop),stop=n.stops.filter(s=>s.id===q.id);
        eq(stop.length,1);
        note.loop={start:q.step,stop:stop[0].step,seconds:(stop[0].step-q.step)*dt};
        eq(note.loop.seconds,hand.lure.N8);
        eq([get(v,'last').audio.loop,get(v,'over').audio.loop],[true,false]);
      }
    }
    for(const f of v.frames.filter(f=>f.path)){
      eq(f.path,id+'-'+f.label+'.jpg');eq(hash(join(root,f.path)),f.hash);
      files.push(f.path);counts.photos++;
    }
    for(const k of ['requests','commands','callbacks','priorDrops'])counts[k]+=note[k];
    visits[id]=note;
  }
  eq(readdirSync(root).sort(),files.sort());
  const pairsSeen=[];
  for(const r of [hi,lo]){
    const base=name(r.f),a=loaded[base+'-on'],b=loaded[base+'-off'];
    const h=a.header,q=b.header;
    eq([h.base,h.hit,h.arrive,h.turn],[q.base,q.hit,q.arrive,q.turn]);
    eq(a.trace.rules.filter(v=>v[1]<r.window.time),b.trace.rules.filter(v=>v[1]<r.window.time));
    eq(a.frames.map(v=>project(v.state)),b.frames.map(v=>project(v.state)));
    const on=l=>get(a,l),off=l=>get(b,l);
    const distances=l=>[on(l),off(l)].map(v=>distance(r.source,v.at));
    eq([on('ready').mode,on('sound').mode,on('sound').goal,on('sound').by,on('answer').mode],
      ['patrol','hunt',r.goal,false,'search']);
    eq([on('sound').t,on('answer').t],[r.window.time,r.end]);
    for(const l of ['ready','sound','incoming','near','answer'])eq(off(l).mode,'patrol');
    const closest=a.frames.find(z=>z.state.t===r.closest.t).label;
    const near=distances(closest);
    close(near[0],r.closest.near);close(near[1],r.closest.quiet);
    const atAnswer=distances('answer');
    assert(atAnswer[0]<atAnswer[1]);
    pairsSeen.push({base,seed:h.query.seed,hit:on('sound').t,answer:on('answer').t,source:r.source,
      atAnswer,closest:{label:closest,t:r.closest.t,distances:near},near:distances('near'),incoming:distances('incoming')});
  }
  return {loaded,rows,bank,orders,report:{pin,study,schedule,order:hash(order),root,records,visits,counts,pairsSeen}};
}
const old=side(oldStem,oldRoot,packed,2),now=side(newStem,newRoot,rung,1);
eq(old.rows,now.rows);eq(old.bank.index,now.bank.index);
eq(old.orders.rolls,now.orders.rolls);eq(old.report.pairsSeen,now.report.pairsSeen);
eq(old.bank.faults,[{id:'N27-lure',on:true,played:{[bell]:2},want:{[bell]:1}}]);eq(now.bank.faults,[]);
for(const [i,b] of now.bank.rows.entries()){
  const a=old.bank.rows[i],{first,last,played,ok,...same}=a;
  eq(strip(b,Object.keys(same)),same);
  eq(b.ok,true);eq(b.played,b.want);
  if(ok)eq(played,b.played);
}
const comparisons=[];
for(const id of ids){
  const a=old.loaded[id],b=now.loaded[id];
  for(const k of ['commands','trace','frames','turn','base','hit','arrive'])eq(a.header[k],b.header[k]);
  for(const k of ['rules','signal','events','inputs','changes','screens'])eq(a.trace[k],b.trace[k],id+' '+k);
  const cues=t=>t.pulses.map(({player,...rest})=>rest);
  eq(cues(a.trace),cues(b.trace));
  const scene=v=>v.frames.map(f=>[f.label,project(f.state),point(f.state)]);
  eq(scene(a),scene(b));
  const pictures=v=>v.frames.filter(q=>q.path).map(q=>q.png);
  eq(pictures(a),pictures(b));
  const data=v=>v.requests.filter(q=>q.hash!==v.header.pin.js&&q.key!=='index.html')
    .map(q=>[q.key,q.hash]).sort();
  eq(data(a),data(b));
  comparisons.push({id,callbacks:a.trace.rules.length,frames:a.frames.length,identicalPNG:pictures(a).length,
    voiceCounts:[old,now].map(v=>v.report.visits[id].voices.length)});
}
const report={old:old.report,now:now.report,comparisons,orders:now.orders.rows.length,gap:now.orders.gap};
const bytes=Buffer.from(JSON.stringify(report,null,2)+'\n');
if(!mode)write(out,bytes,{flag:'wx'});
eq(hash(out),sha(bytes));
console.log('R455 paired visits',JSON.stringify(comparisons));
console.log('Listener',JSON.stringify(report.now.pairsSeen));
console.log('Press boundary',JSON.stringify(report.now.visits['N27-repeat'].repeat));
console.log('Radio',JSON.stringify(report.now.visits['N8-lure-on'].loop));
console.log('Same signals, rules, camera, actor and captured pixels. Counts',report.old.counts,report.now.counts);
console.log('Witness SHA-256',sha(bytes));
