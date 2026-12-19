// node tools/lib/case-audit.mjs OLD NEW REPRO write|read FILE [OLD_VIEW NEW_VIEW ...]
// Inspect mode also accepts original visits on their own and "-" for NEW.
// Save lossless measurements before composing any reduced status pictures.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {digest,sha} from './locker-night.mjs';
import * as builds from './comfort-release.mjs';
import {replies} from './mist-check.mjs';
import {plan,visit,modes} from './case-check.mjs';
import {project,blink,delta} from './case-meter.mjs';

const eq=assert.deepEqual,plain=o=>JSON.parse(JSON.stringify(o));
const [oldGame,game,repro,mode,file,...args]=process.argv.slice(2);
const home=resolve('out/work'),checking=mode==='read',survey=mode==='inspect';
assert(checking||survey||mode==='write');
if(checking)eq(args,[]);
const inputs=checking?JSON.parse(read(file)).inputs:args;
assert(inputs.length>0);
for(const p of [oldGame,game,repro,file,...inputs])if(p!=='-')eq(dirname(resolve(p)),home);
const old=await plan(oldGame,builds.misty);
const now=game==='-'?null:await plan(game,builds.cased);
if(now){
  eq(now.row,old.row);eq(now.commands,old.commands);eq(now.trace,old.trace);
  const room=structuredClone(now.room);delete room.own_things.find(t=>t.code==='J7').lens;
  eq(room,old.room);
}else assert(survey);

// The first reproduction used a separate, simpler capture routine and
// saved the browser's actual PNGs, not a WebP or delta representation.
const raw=read(join(repro,'visit.json')),evidence=JSON.parse(raw),control={};
eq(evidence.release,old.release);eq(evidence.row,plain(old.row));eq(evidence.inputs,old.row.stats.commands);
eq(evidence.records.map(r=>r.name),['red','dim','ready']);replies(evidence.requests,old);
for(const r of evidence.records){
  const b=read(join(repro,r.name+'.png'));
  eq(sha(b),r.hash);eq(r.hash,'f4956e13817a1c37c3a7efd3c8b8e44a3579972896abfe825f11b176f918fa6e');
  eq(r.changed,0);eq([r.state.rays.sampled,r.state.rays.clear],[561,0]);
  const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[640,360,3]);control[r.name]=sha(data);
}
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
  if(view!=='stereo'){
    flat??=v.a.history.steps;eq(v.a.history.steps,flat);
  }
  return v;
}
function minusLens(s){
  const {lens,...piece}=s.piece;
  assert(lens);return {...s,piece};
}
function matched(a,b){
  eq(a.a.history,b.a.history);eq(a.a.entry,b.a.entry);eq(a.a.travel,b.a.travel);
  eq(a.metadata.hand,b.metadata.hand);
  for(const [tag,f] of Object.entries(a.rows)){
    const n=b.rows[tag];
    eq(f.state,minusLens(n.state),'state changed at '+tag);
    eq(f.eyes,n.eyes,tag);
  }
}
function reject(label,fn){
  assert.throws(fn,undefined,label);guards.push(label);
}
function projected(v,e,key,tag,prev){
  const f=v.rows[tag],s=f.state.piece;
  return project(f,e,v.a.history.geometry,key==='lamp'?s.lens:s,v.pixels[tag],prev?.pixels[tag]);
}
const summary=({clear,...rest})=>rest;
function checkBlink(signal){
  // Grain changes at different instants on desktop. Require the same
  // pixels to become bright, dimmer and bright again, not identical noise.
  assert(signal.count>0&&signal.peak>0&&signal.largest>1&&signal.bounds);
}
for(const view of modes){
  const a=await load('old',view),b=await load('new',view);
  if(!a){assert(!b);continue;}
  if(view==='quest')for(const r of evidence.records){
    const {state:s,raw}=a.rows[r.name];
    eq(raw,control[r.name]);
    eq([s.k,s.t,s.pose,s.views[0].world,s.views[0].projection,s.job],
      [r.state.k,r.state.t,r.state.pose,r.state.eye,r.state.projection,r.state.job[0]]);
  }
  if(b)matched(a,b);
  for(const [e] of a.rows.red.state.views.entries()){
    const who=view==='stereo'?['left','right'][e]:view;
    const before=projected(a,e,'backing','red');
    const original={open:summary(before),pulse:blink(a.rows.red,e,before.clear,a.pixels),
      delta:delta(a.rows.red,e,a.pixels.red,a.pixels.dim)};
    if(view==='quest'){
      eq(original.open.report,evidence.records[0].state.rays);
      eq([original.delta.changed,original.pulse.count],[0,0]);
    }else if(view==='desktop')eq([before.report.sampled,before.report.clear,original.pulse.count],[2258,0,0]);
    else assert(before.report.clear>0&&before.report.clear<before.report.sampled&&original.pulse.count>0);
    console.log('ORIGINAL',who,original.open.report,original.pulse,original.delta);
    if(!b)continue;
    const lens=projected(b,e,'lamp','red',a),pulse=blink(b.rows.red,e,lens.clear,b.pixels,a.pixels);
    const current={},differences={};
    for(const [tag,f] of Object.entries(b.rows)){
      const oldKey=projected(a,e,'backing',tag),key=projected(b,e,'backing',tag,a);
      const light=projected(b,e,'lamp',tag,a);
      eq(oldKey.report,key.report);
      const {report}=light;
      assert(report.sampled>0);eq(report.sampled,report.clear,who+' '+tag);
      eq(report,lens.report,'the mounting point moved at '+tag);
      const oldPost=project(f,e,a.a.history.geometry,f.state.piece.lens,a.pixels[tag]);
      eq([oldPost.strongRed,oldPost.strongGreen],[0,0]);
      const d=delta(f,e,a.pixels[tag],b.pixels[tag]);
      current[tag]={time:f.state.t,step:f.state.k,colour:f.state.piece.colour,
        angles:f.state.piece.grips.map(g=>g.value),worked:f.state.job.worked,
        oldKey:summary(oldKey),key:summary(key),light:summary(light)};
      differences[tag]=d;
      console.log('PIXELS',who,tag,report.sampled,light.strongRed,light.redLed,light.strongGreen,
        light.different,'key',key.report.clear,key.strongRed,key.strongGreen,'changed',d.changed,d.bounds);
    }
    const after=delta(b.rows.red,e,b.pixels.red,b.pixels.dim);
    console.log('CONFIRMED BLINK',who,pulse,after);
    comparisons[who]={original,current,pulse,after,differences};
    if(!survey){
      checkBlink(pulse);
      if(view!=='desktop')eq(pulse.again,pulse.count);
      // Both press and release must have an actual rendered result.
      for(const tag of ['red','dim','ready','swing','half','key','fixed','green']){
        const {light,colour}=current[tag];
        assert(light.different>0,who+' '+tag+' same as original');
        assert((colour==='#30d060'?light.strongGreen:colour==='#ff2a1a'?light.strongRed:light.redLed)>0,
          who+' '+tag+' no colour');
      }
      for(const tag of ['fixed','green']){
        const key=current[tag].key;
        eq(key.report.clear,key.report.sampled);assert(key.strongGreen>0);
      }
      reject(who+' frozen bright',()=>checkBlink(blink(b.rows.red,e,lens.clear,{...b.pixels,dim:b.pixels.red},a.pixels)));
      reject(who+' old pixels',()=>checkBlink(blink(b.rows.red,e,lens.clear,a.pixels,a.pixels)));
      reject(who+' blocked post',()=>checkBlink(blink(b.rows.red,e,[],b.pixels,a.pixels)));
    }
  }
}
eq(where.size,0);old.m.pkg.site.clean();if(now)now.m.pkg.site.clean();
const totals={sessions:Object.keys(visits).length,pictures:Object.keys(comparisons).length,
  draws:0,rules:0,requests:0,viewports:0};
for(const r of Object.values(visits)){
  for(const k of ['draws','rules','requests'])totals[k]+=r[k];
  totals.viewports+=r.draws*(r.view==='stereo'?2:1);
}
console.log('VISITS',totals,'guards',guards.length);
if(!survey){
  eq([totals.sessions,totals.pictures,guards.length],[6,4,12]);
  const measurement={old:builds.misty.game,game:now.release.game,tree:now.release.tree,version,card,inputs,
    repro:{dir:repro,hash:sha(raw),control},route:old.row,visits,comparisons,guards,totals};
  const buf=Buffer.from(JSON.stringify(measurement,null,2)+'\n');
  if(!checking){
    const d=statfsSync('.');assert(d.bavail*d.bsize>2101248*1024+buf.length+65536);
    write(file,buf,{flag:'wx'});
  }
  assert(read(file).equals(buf));console.log('Measurement SHA-256',sha(buf));
}
