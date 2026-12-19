// node tools/lib/pa-audit.mjs [frame] OLD NEW write|read FILE [VISIT ...]
// Use "-" for NEW and FILE in inspect mode to test the baseline alone.
// Do not count a prompt, a rule update or an unobstructed ray as a pixel.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {sha} from './locker-night.mjs';
import * as builds from './comfort-release.mjs';
import {plan,visit,modes} from './pa-check.mjs';
import {support,verifyWood,partition,contacts,plaster} from './pa-wood.mjs';
import {project,blink,delta} from './case-meter.mjs';

const eq=assert.deepEqual;
const argv=process.argv.slice(2),framePair=argv[0]==='frame';
if(framePair)argv.shift();
const [oldGame,game,mode,file,...args]=argv;
const home=resolve('out/work'),checking=mode==='read',survey=mode==='inspect';
assert(checking||survey||mode==='write');
if(checking)eq(args,[]);
const inputs=checking?JSON.parse(read(file)).inputs:args;
assert(inputs.length>0);
for(const p of [oldGame,game,file,...inputs])if(p!=='-')eq(dirname(resolve(p)),home);
const old=await plan(oldGame,framePair?builds.swung:builds.relayed);
const now=game==='-'?null:await plan(game,framePair?builds.mounted:builds.signalled);
if(now){
  eq(now.row,old.row);eq(now.commands,old.commands);eq(now.trace,old.trace);
  const rooms=structuredClone(now.rooms);
  if(framePair)rooms.sculpture.own_things=structuredClone(old.rooms.sculpture.own_things);
  else delete rooms.sculpture.own_things;
  eq(rooms,old.rooms);eq(now.wood.geometry,old.wood.geometry);eq(now.wall.geometry,old.wall.geometry);
}else assert(survey);
const where=new Map();
for(const path of inputs){
  const r=JSON.parse(gunzipSync(read(join(path,'session.json.gz')),{maxOutputLength:8e6}));
  const side=r.release.game===old.release.game?'old':'new';
  if(side==='new')eq(r.release,now.release);
  const wide=r.view==='quest'&&r.size.width===1280;
  if(wide)eq([side,framePair],['new',true]);
  const role=side+'-'+(wide?'wide':r.view);
  assert(modes.includes(r.view)&&!where.has(role));where.set(role,path);
}
const visits={},comparisons={},guards=[];
let card,version,flat;
async function load(side,view,wide=false){
  const key=side+'-'+(wide?'wide':view),dir=where.get(key);
  if(!dir){assert(survey,'missing '+key);return null;}
  const v=await visit(dir,side==='old'?old:now,view,wide);
  if(framePair&&side==='old'){
    const {leaf,fixed}=partition(old.wood.triangles),m=v.rows.red.state.piece.matrix;
    const full=support(m,leaf),without=contacts(m,fixed);
    eq(full,v.metadata.backing);eq(full.samples,45);eq(without,Array(45).fill(null));
    v.metadata.seat={leaf:leaf.length,fixed:fixed.length,backed:full.samples,afterExcludingLeaf:0};
    console.log('DOOR DEPENDENCE',key,v.metadata.seat);
  }
  if(framePair&&side==='new'){
    const {seat}=v.metadata;
    eq([seat.original,seat.noLeaf,seat.oak],[45,45,0]);
    console.log('INDEPENDENT MOUNT',key,seat);
  }
  card??=v.a.card;version??=v.a.version;
  eq([v.a.card,v.a.version],[card,version]);
  visits[key]=v.metadata;where.delete(key);
  if(['quest','desktop'].includes(view)){
    flat??=v.a.history.steps;eq(v.a.history.steps,flat);
  }
  console.log('VERIFIED',key,v.metadata.session,v.metadata.requests,v.metadata.rules,v.metadata.units,
    v.metadata.backing,v.metadata.hand);
  return v;
}
function withoutMark(s){
  const {piece:{index,matrix,marks,...piece},triangles,...rest}=s;
  return {...rest,piece};
}
function matched(a,b){
  // Only the candidate sampled the plaster in the live scene. The
  // independent asset reader checks this observation before comparison.
  const {wall,...history}=b.a.history;
  eq(!!wall,framePair);eq(a.a.history,history);eq(a.a.entry,b.a.entry);eq(a.a.travel,b.a.travel);
  if(framePair){
    eq(a.a.path,b.a.path);eq(a.a.inputs,b.a.inputs);
    eq(a.a.test,b.a.test);eq(a.a.hand,b.a.hand);
  }
  eq(a.metadata.hand,b.metadata.hand);eq(a.a.rest,b.a.rest);
  eq(a.metadata.wood.sampled,b.metadata.wood.sampled);
  const media=x=>x.a.requests.map(t=>t.key).filter(k=>k!==x.a.release.asset).sort();
  eq(media(a),media(b));
  for(const [tag,f] of Object.entries(a.rows)){
    const n=b.rows[tag];
    eq(withoutMark(f.state),withoutMark(n.state),'state or drawing costs changed at '+tag);
    assert(n.state.triangles<=f.state.triangles);
    if(framePair)eq(n.state.triangles,f.state.triangles);
    eq(f.eyes,n.eyes,tag);
  }
}
function reject(label,fn){
  assert.throws(fn,undefined,label);guards.push(label);
}
function checkBlink(signal){
  assert(signal.count>0&&signal.peak>0&&signal.largest>1&&signal.bounds);
}
function outside(v){
  const f=v.rows.red,frame=v.pixels.red,done=v.pixels.fixed;
  eq([f.width,f.height],[640,360]);
  let all=0,changed=0;
  for(let y=0;y<360;y++){
    if(y>=256&&y<320)continue;
    for(let x=0;x<640;x++){
      const j=(640*y+x)*3;all++;
      if(!frame.subarray(j,j+3).equals(done.subarray(j,j+3)))changed++;
    }
  }
  eq(all,189440);
  return {all,changed,whole:delta(f,0,frame,done)};
}
function projected(v,e,tag,prev){
  const f=v.rows[tag];
  return project(f,e,v.a.history.geometry,f.state.piece,v.pixels[tag],prev?.pixels[tag]);
}
const summary=({clear,...rest})=>rest;
// A prompt rectangle and actual pixels are separate evidence. Count the
// centres under the DOM box, then measure the light OUTSIDE it as well.
// No DOM rectangle measures a headset caption.
function overlap(v,e,tag,mark){
  const f=v.rows[tag],{views,print}=f.state;
  if(views.length!==1)return;
  const outside=mark.clear.filter(i=>!print.some(([x,y,w,h])=>{
    const u=i%f.width+.5,t=Math.floor(i/f.width)+.5;
    return u>=x&&u<x+w&&t>=y&&t<y+h;
  }));
  eq(e,0);
  const frame=v.pixels[tag];
  let strongRed=0,strongGreen=0,redLed=0;
  for(const i of outside){
    const r=frame[3*i],g=frame[3*i+1],b=frame[3*i+2];
    strongRed+=+(r>155&&r-g>70&&r-b>60);
    strongGreen+=+(g>145&&g-r>60&&g-b>25);
    redLed+=+(r>g&&r>b);
  }
  if(outside.length===mark.clear.length)
    eq([strongRed,strongGreen,redLed],[mark.strongRed,mark.strongGreen,mark.redLed]);
  return {rect:print,inBox:mark.clear.length-outside.length,outside:outside.length,strongRed,strongGreen,redLed};
}
// Native, independent 1280 by 720 keyboard visit. The shrinking prompt
// occupies different pixels on a wide canvas. A scaled-up crop of the
// small picture could not tell us whether the light still intersects it.
async function checkWide(small){
  const v=await load('new','quest',true);if(!v)return;
  eq(v.a.history,small.a.history);eq(v.a.query,small.a.query);eq(v.a.requests.length,small.a.requests.length);
  eq(v.metadata.seat,small.metadata.seat);
  const normal=s=>{
    const {print,views,...rest}=s;
    return {...rest,views:views.map(({viewport,...camera})=>camera)};
  };
  const current={};
  let first;
  for(const [tag,f] of Object.entries(v.rows)){
    const s=f.state,base=small.rows[tag].state;
    eq(normal(s),normal(base),'state changed after resizing: '+tag);
    eq(s.views[0].viewport,[0,0,1280,720]);eq(base.views[0].viewport,[0,0,640,360]);
    const mark=projected(v,0,tag),prompt=overlap(v,0,tag,mark);
    first??=mark;eq(mark.report,first.report);eq(mark.report.clear,mark.report.sampled);
    const {report:{bounds:[x0,y0,x1,y1]}}=mark;
    assert(x0>=0&&y0>=0&&x1<=1280&&y1<=720&&mark.report.sampled>0);
    const colour=s.piece.colour;
    current[tag]={time:s.t,step:s.k,worked:s.job.worked,colour,light:summary(mark),prompt};
    console.log('WIDE',tag,'total',mark.clear.length,'in prompt',prompt.inBox,
      'outside RGB',prompt.strongRed,prompt.redLed,prompt.strongGreen);
    if(!survey&&tag!=='clear'){
      eq(prompt.inBox,0,'1280 prompt crossed signal at '+tag);
      assert((colour==='#30d060'?mark.strongGreen:colour==='#ff2a1a'?mark.strongRed:mark.redLed)>0);
    }
  }
  const pulse=blink(v.rows.red,0,first.clear,v.pixels);
  checkBlink(pulse);eq(pulse.again,pulse.count);
  comparisons.wide={current,pulse};
}
for(const view of modes){
  const a=await load('old',view),b=await load('new',view);
  if(!a){assert(!b);continue;}
  if(b){
    matched(a,b);
    if(framePair&&view==='quest')await checkWide(b);
    const m=b.rows.red.state.piece.matrix,misplaced=[...m];misplaced[12]+=.01;
    reject(view+' floating light',()=>support(misplaced,framePair?now.wall.triangles:now.wood.triangles));
    if(framePair){
      const badWall=structuredClone(b.a.history);
      badWall.wall.geometry[0].geom.vertices[0]+=.01;
      reject(view+' wrong wall',()=>plaster(badWall,m,now.wall,now.wood));
      reject(view+' relies on old door',()=>plaster(b.a.history,a.rows.red.state.piece.matrix,now.wall,now.wood));
    }
    const bad=structuredClone(b.a);bad.history.geometry[0].geom.vertices.pop();
    reject(view+' missing vertex',()=>verifyWood(bad,now.wood));
    const changed=structuredClone(b.rows);changed.red.state.pose[0]+=.01;
    reject(view+' shifted guard',()=>matched(a,{...b,rows:changed}));
  }
  for(const [e] of a.rows.red.state.views.entries()){
    const who=a.rows.red.state.views.length===1?view:view+'-glove-'+['left','right'][e]+'-eye';
    const before=projected(a,e,'red');
    const original={[framePair?'onDoor':'hidden']:summary(before),pulse:blink(a.rows.red,e,before.clear,a.pixels),
      delta:delta(a.rows.red,e,a.pixels.red,a.pixels.dim)};
    assert(before.report.sampled>0);
    if(framePair){
      eq(before.report.clear,before.report.sampled);checkBlink(original.pulse);
      const priorGreen=projected(a,e,'green');
      eq(priorGreen.report,before.report);assert(priorGreen.strongGreen>0);
      original.green=summary(priorGreen);
      if(view!=='desktop')eq(original.pulse.again,original.pulse.count);
    }else{
      eq(before.report.clear,0);
      eq(before.report.blocked,{sculpture_oak:before.report.sampled});eq(original.pulse.count,0);
      if(view!=='desktop'){
        eq(a.rows.red.raw,a.rows.dim.raw);eq(a.rows.ready.raw,a.rows.red.raw);
        eq(original.delta.changed,0);
      }
      if(view==='quest'){
        original.repair=outside(a);
        eq([before.report.sampled,original.repair.changed,original.repair.whole.changed],[7562,0,13448]);
      }
    }
    console.log('ORIGINAL',who,original);
    if(!b)continue;
    const lens=projected(b,e,'red',a),pulse=blink(b.rows.red,e,lens.clear,b.pixels,a.pixels);
    if(framePair){
      const occupied=new Set(before.clear);
      assert(lens.clear.every(i=>!occupied.has(i)),who+' same screen space');
      const seen=(grid,pixels)=>blink(b.rows.red,e,grid,pixels).count;
      original.blinkLeftOnDoor=seen(before.clear,b.pixels);
      original.blinkAtNewSiteBefore=seen(lens.clear,a.pixels);
      eq([original.blinkLeftOnDoor,original.blinkAtNewSiteBefore],[0,0]);
      eq(pulse,blink(b.rows.red,e,lens.clear,b.pixels));
      const [x0,y0,x1,y1]=lens.report.bounds;
      assert(x0>=0&&y0>=0&&x1<=640&&y1<=b.rows.red.height,who+' signal clipped');
    }
    const current={};
    for(const [tag,f] of Object.entries(b.rows)){
      const light=tag==='red'?lens:projected(b,e,tag,a);
      const {report}=light;
      assert(report.sampled>0);eq(report.sampled,report.clear,who+' '+tag);
      eq(report,lens.report,'mount moved at '+tag);
      const d=delta(f,e,a.pixels[tag],b.pixels[tag]),s=f.state;
      const prompt=framePair?overlap(b,e,tag,light):undefined;
      if(prompt)console.log('PROMPT',who,tag,'in',prompt.inBox,'outside',prompt.outside,
        'outside RGB',prompt.strongRed,prompt.redLed,prompt.strongGreen);
      current[tag]={time:s.t,step:s.k,colour:s.piece.colour,worked:s.job.worked,prompt,
        calls:s.calls,programs:s.programs,triangles:s.triangles,was:a.rows[tag].state.triangles,
        light:summary(light),delta:d};
      console.log('PIXELS',who,tag,s.piece.colour,report.sampled,light.strongRed,light.redLed,light.strongGreen,
        light.different,'diff',d.changed,d.bounds,'cost',s.calls,s.programs,s.triangles,a.rows[tag].state.triangles);
    }
    const after=delta(b.rows.red,e,b.pixels.red,b.pixels.dim);
    const repair=view==='quest'?outside(b):null;
    console.log('PULSE',who,pulse,after,repair);
    comparisons[who]={original,current,pulse,after,repair};
    if(!survey){
      checkBlink(pulse);
      if(view!=='desktop')eq(pulse.again,pulse.count);
      if(repair)assert(repair.changed>0);
      // Do not claim that an active tablet is transparent.
      for(const [tag,{light,colour,prompt}] of Object.entries(current)){
        if(tag==='clear')continue;
        assert(light.different>0,who+' '+tag+' same as original');
        assert((colour==='#30d060'?light.strongGreen:colour==='#ff2a1a'?light.strongRed:light.redLed)>0,
          who+' '+tag+' no colour');
        if(prompt){
          if(['red','dim','ready','fixed','green','end'].includes(tag))eq(prompt.inBox,0);
          assert((colour==='#30d060'?prompt.strongGreen:colour==='#ff2a1a'?prompt.strongRed:prompt.redLed)>0,
            who+' '+tag+' no light clear of instruction');
        }
      }
      reject(who+' frozen bright',()=>checkBlink(blink(b.rows.red,e,lens.clear,{...b.pixels,dim:b.pixels.red},a.pixels)));
      reject(who+' old pixels',()=>checkBlink(blink(b.rows.red,e,lens.clear,a.pixels,a.pixels)));
      reject(who+' behind oak',()=>checkBlink(blink(b.rows.red,e,[],b.pixels,a.pixels)));
    }
  }
}
eq(where.size,0);old.m.pkg.site.clean();if(now)now.m.pkg.site.clean();
const totals={sessions:Object.keys(visits).length,pictures:Object.keys(comparisons).length,
  draws:0,rules:0,requests:0,viewports:0};
for(const r of Object.values(visits)){
  for(const k of ['draws','rules','requests'])totals[k]+=r[k];
  totals.viewports+=r.draws*(['left','right'].includes(r.view)?2:1);
}
console.log('VISITS',totals,'guards',guards.length);
if(!survey){
  eq([totals.sessions,totals.pictures,guards.length],framePair?[9,7,38]:[8,6,30]);
  const measurement={old:old.release.game,game:now.release.game,tree:now.release.tree,version,card,inputs,
    route:old.row,visits,comparisons,guards,totals};
  const buf=Buffer.from(JSON.stringify(measurement,null,2)+'\n');
  if(!checking){
    const d=statfsSync('.');assert(d.bavail*d.bsize>2101248*1024+buf.length+65536);
    write(file,buf,{flag:'wx'});
  }
  assert(read(file).equals(buf));console.log('Measurement SHA-256',sha(buf));
}
