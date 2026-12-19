// node tools/lib/pa-audit.mjs OLD NEW write|read FILE [VISIT ...]
// Use "-" for NEW and FILE in inspect mode to test the baseline alone.
// Do not count a prompt, a rule update or an unobstructed ray as a pixel.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {sha} from './locker-night.mjs';
import * as builds from './comfort-release.mjs';
import {plan,visit,modes} from './pa-check.mjs';
import {support,verifyWood} from './pa-wood.mjs';
import {project,blink,delta} from './case-meter.mjs';

const eq=assert.deepEqual;
const [oldGame,game,mode,file,...args]=process.argv.slice(2);
const home=resolve('out/work'),checking=mode==='read',survey=mode==='inspect';
assert(checking||survey||mode==='write');
if(checking)eq(args,[]);
const inputs=checking?JSON.parse(read(file)).inputs:args;
assert(inputs.length>0);
for(const p of [oldGame,game,file,...inputs])if(p!=='-')eq(dirname(resolve(p)),home);
const old=await plan(oldGame,builds.relayed);
const now=game==='-'?null:await plan(game,builds.signalled);
if(now){
  eq(now.row,old.row);eq(now.commands,old.commands);eq(now.trace,old.trace);
  const rooms=structuredClone(now.rooms);delete rooms.sculpture.own_things;
  eq(rooms,old.rooms);eq(now.wood.geometry,old.wood.geometry);
}else assert(survey);
const where=new Map();
for(const path of inputs){
  const r=JSON.parse(gunzipSync(read(join(path,'session.json.gz')),{maxOutputLength:8e6}));
  const side=r.release.game===old.release.game?'old':'new';
  if(side==='new')eq(r.release,now.release);
  const role=side+'-'+r.view;
  assert(modes.includes(r.view)&&!where.has(role));where.set(role,path);
}
const visits={},comparisons={},guards=[];
let card,version,flat;
async function load(side,view){
  const key=side+'-'+view,dir=where.get(key);
  if(!dir){assert(survey,'missing '+key);return null;}
  const v=await visit(dir,side==='old'?old:now,view);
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
  eq(a.a.history,b.a.history);eq(a.a.entry,b.a.entry);eq(a.a.travel,b.a.travel);
  eq(a.metadata.hand,b.metadata.hand);eq(a.a.rest,b.a.rest);
  eq(a.metadata.wood.sampled,b.metadata.wood.sampled);
  const media=x=>x.a.requests.map(t=>t.key).filter(k=>k!==x.a.release.asset).sort();
  eq(media(a),media(b));
  for(const [tag,f] of Object.entries(a.rows)){
    const n=b.rows[tag];
    eq(withoutMark(f.state),withoutMark(n.state),'state or drawing costs changed at '+tag);
    assert(n.state.triangles<=f.state.triangles);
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
for(const view of modes){
  const a=await load('old',view),b=await load('new',view);
  if(!a){assert(!b);continue;}
  if(b){
    matched(a,b);
    const m=b.rows.red.state.piece.matrix,misplaced=[...m];misplaced[12]+=.01;
    reject(view+' floating light',()=>support(misplaced,now.wood.triangles));
    const bad=structuredClone(b.a);bad.history.geometry[0].geom.vertices.pop();
    reject(view+' missing vertex',()=>verifyWood(bad,now.wood));
    const changed=structuredClone(b.rows);changed.red.state.pose[0]+=.01;
    reject(view+' shifted guard',()=>matched(a,{...b,rows:changed}));
  }
  for(const [e] of a.rows.red.state.views.entries()){
    const who=a.rows.red.state.views.length===1?view:view+'-glove-'+['left','right'][e]+'-eye';
    const before=projected(a,e,'red');
    const original={hidden:summary(before),pulse:blink(a.rows.red,e,before.clear,a.pixels),
      delta:delta(a.rows.red,e,a.pixels.red,a.pixels.dim)};
    assert(before.report.sampled>0);eq(before.report.clear,0);
    eq(before.report.blocked,{sculpture_oak:before.report.sampled});eq(original.pulse.count,0);
    if(view!=='desktop'){
      eq(a.rows.red.raw,a.rows.dim.raw);eq(a.rows.ready.raw,a.rows.red.raw);
      eq(original.delta.changed,0);
    }
    if(view==='quest'){
      original.repair=outside(a);
      eq([before.report.sampled,original.repair.changed,original.repair.whole.changed],[7562,0,13448]);
    }
    console.log('ORIGINAL',who,original);
    if(!b)continue;
    const lens=projected(b,e,'red',a),pulse=blink(b.rows.red,e,lens.clear,b.pixels,a.pixels);
    const current={};
    for(const [tag,f] of Object.entries(b.rows)){
      const light=tag==='red'?lens:projected(b,e,tag,a);
      const {report}=light;
      assert(report.sampled>0);eq(report.sampled,report.clear,who+' '+tag);
      eq(report,lens.report,'mount moved at '+tag);
      const d=delta(f,e,a.pixels[tag],b.pixels[tag]),s=f.state;
      current[tag]={time:s.t,step:s.k,colour:s.piece.colour,worked:s.job.worked,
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
      for(const [tag,{light,colour}] of Object.entries(current)){
        if(tag==='clear')continue;
        assert(light.different>0,who+' '+tag+' same as original');
        assert((colour==='#30d060'?light.strongGreen:colour==='#ff2a1a'?light.strongRed:light.redLed)>0,
          who+' '+tag+' no colour');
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
  eq([totals.sessions,totals.pictures,guards.length],[8,6,30]);
  const measurement={old:old.release.game,game:now.release.game,tree:now.release.tree,version,card,inputs,
    route:old.row,visits,comparisons,guards,totals};
  const buf=Buffer.from(JSON.stringify(measurement,null,2)+'\n');
  if(!checking){
    const d=statfsSync('.');assert(d.bavail*d.bsize>2101248*1024+buf.length+65536);
    write(file,buf,{flag:'wx'});
  }
  assert(read(file).equals(buf));console.log('Measurement SHA-256',sha(buf));
}
