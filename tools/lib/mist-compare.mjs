// R452. Compare the alarm to the *same* instant with its drawing omitted;
// different times alone would count animation and post-process grain.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {measure,overlap} from './mist-meter.mjs';
import {samePose,replies,samples} from './mist-check.mjs';
import {names} from './mist-route.mjs';

const eq=assert.deepEqual;
const plain=a=>JSON.parse(JSON.stringify(a));
const oldState=({mist,spot,...rest})=>rest;
const reset=s=>({...s,mist:{...s.mist,mask:1}});

export async function baseline(dir,plan){
  const source=read(join(dir,'visit.json')),info=JSON.parse(source),images={},pixels={};
  eq(info.release,plan.release);eq(info.row,plain(plan.facts.row));eq(info.inputs,info.row.stats.commands);
  replies(info.requests,plan);
  eq(info.records.map(r=>r.name),['before','break','floor']);
  for(const item of info.records){
    const {name,state:s,hash,changed}=item;
    const f=read(join(dir,name+'.png'));eq(sha(f),hash);
    const {data,info:m}=await sharp(f).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([m.width,m.height,m.channels,changed],[640,360,3,0]);
    eq([s.k,s.flag,s.room,s.torch,s.tablet],[info.row.shots[name],name!=='before','paintings',true,false]);
    eq(s.t,Math.floor((s.k-1)/15)/4);
    eq(s.eye,info.records[0].state.eye);eq(s.pose,info.records[0].state.pose);
    if(pixels.before)assert(data.equals(pixels.before));
    images[name]=sha(data);pixels[name]=data;
  }
  return {info,pixels,metadata:{dir,session:sha(source),images,requests:info.requests.length}};
}

export function repair({rows}){
  const at=key=>rows[key].state;
  const b=at('alarm'),c=at('clear');
  eq(b.panel,[true,true,false,true,true,true]);eq(b.feed,0);
  eq(b.words.lines[1],'Broken: Climate alarm (Workshop)');
  eq(c.panel,[true,true,true,true,false,true]);eq(c.feed,1);
  eq(c.words.lines[1],'Nothing broken right now.');
  eq(['ready','half','last','fixed'].map(k=>{
    const s=at(k);return [s.jobs[0].worked,s.tell.colour,s.t,s.fx.haze];
  }),[[0,'#400000',53.75,true],[2.5,'#400000',56.25,true],
    [4.75,'#ff2a1a',58.5,true],[5,'#30d060',58.75,false]]);
  assert(at('ready').message.startsWith('E, held: Hold the reset, then turn the dial back'));
  assert(at('half').message.endsWith('(2.5 s)'));eq(at('fixed').message,'');
  eq(at('return').fx.haze,false);
  samePose(at('before').pose,at('return').pose);
  samePose(at('before').camera,at('return').camera);
}

function stable(x,y){
  eq(reset(x.state),reset(y.state),'a different instant: '+x.tag+' / '+y.tag);
  if(x.eyes)eq({...x.eyes,frame:0},{...y.eyes,frame:0});
}
function restored(x,y){
  stable(x,y);eq(x.raw,y.raw,'RGB not restored: '+x.tag);
  eq(x.gl,y.gl);
}

export function gallery(newer,prior){
  const {a,rows:r,pixels:p,size,stereo}=newer,quest=a.view==='quest';
  if(quest){
    for(const {name,state:s} of prior.info.records){
      const t=r[name].state;
      eq([t.k,t.t,t.room,t.fx.haze,t.pose,t.camera,t.jobs],[s.k,s.t,s.room,s.flag,s.pose,s.eye,s.job]);
    }
  }else{
    const {history:h}=a;
    eq({...h,geometry:undefined},{...prior.a.history,geometry:undefined});
    for(const old of prior.a.frames){
      const now=r[old.tag];
      eq(oldState(now.state),oldState(old.state),'actor, prompt or timer change: '+old.tag);
      // The two extra holds per masked view advance picture count, not game time.
      if(stereo)eq({...old.eyes,frame:0},{...now.eyes,frame:0});
      if(!old.state.fx.haze||old.state.room==='workshop')eq(now.raw,old.raw,old.tag);
    }
  }
  if(!stereo)repair(newer);
  const gains={},matched=[];
  for(const key of samples){
    const x=r[key],air=key==='before'?key:key+'-without';
    samePose(r.before.state.pose,x.state.pose);samePose(r.before.state.camera,x.state.camera);
    if(prior.pixels[key]){
      assert(p[air].equals(prior.pixels[key]),'different clear frame: '+a.view+' '+key);
      matched.push(key);
    }
    if(key==='before')continue;
    stable(x,r[air]);restored(x,r[key+'-again']);
    const q=measure(p[key],p[air],size,stereo);
    for(const v of q)assert(v.changed>0&&v.lower>0,'no floor response: '+key+' '+v.eye);
    gains[key]=q;
  }
  for(const [i,end] of gains.floor.entries()){
    assert(end.changed>gains.break[i].changed,'mist never spread');
    assert(end.lower>end.changed/2,'change above, not on the floor');
  }
  const delta=measure(p.floor,p.three,size,stereo);
  assert(delta.every(x=>x.changed>0));
  console.log('MEASURED gallery',a.view,'clear matches',matched.join(','),
    'first',gains.break.map(v=>v.changed),'4 s',gains.floor.map(v=>[v.changed,v.lower,v.mean,v.peak,v.bounds]));
  return {gains,delta,matched};
}

export function outside(v){
  const {a,rows,pixels:p,size,stereo}=v,table=[];
  for(const name of names){
    const on=name+'-fog',clear=name+'-clear';
    stable(rows[on],rows[clear]);
    const bands=[on,clear].map(k=>{
      const pair=[p[k],p[k+'-omit']];
      stable(rows[k],rows[k+'-omit']);restored(rows[k],rows[k+'-again']);
      return {pair,measure:measure(...pair,size,stereo)};
    });
    const shared=overlap(bands[0].pair,bands[1].pair,size,stereo);
    const effect=measure(p[on],p[clear],size,stereo);
    for(const [i,{both,onlyClear,onlyFog}] of shared.entries()){
      const fog=bands[0].measure[i],air=bands[1].measure[i];
      eq([both+onlyClear,both+onlyFog],[air.grid.cells,fog.grid.cells]);
      const row={name,eye:fog.eye,air,fog,both,onlyClear,onlyFog,mist:effect[i]};
      table.push(row);
      console.log('MEASURED',a.view,a.kind,name,fog.eye,'clear',air.grid.cells,air.grid.mean,
        'mist',fog.grid.cells,fog.grid.mean,'same',both,'floor response',effect[i].changed,
        air.grid.pass&&fog.grid.pass?'PASS':'FAIL');
    }
  }
  return table;
}
