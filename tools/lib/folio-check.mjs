// R663. Compare two sealed clients in the same graphics session. All
// observations come from normal play; never insert a result at the title.
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {WORDS} from '../../src/game/input.js';
import {XR} from '../../src/xr/numbers.js';
import {gl} from './xr-edge-pair.mjs';
import {sha,hash} from './listener-walk.mjs';
import {replay as probe} from './relay-office-check.mjs';
import {verifyNight} from './daybreak-check.mjs';
import {game as prior} from './glass-id.mjs';
import {game} from './folio-id.mjs';
import {oldManifest} from './folio-build.mjs';
import {order,old,base,names,ends} from './folio-live.mjs';

const eq=assert.deepStrictEqual;
const {width,height}=XR.words.screen;
const noReport=['Horror VR Game',WORDS.headset.start,
  'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
  ...WORDS.headset.help,'Grey-box stand-ins: nothing here is final.'];
const byName={run:'listener',near:'statue',bull:null};
const id='5c32dfb2b4ee450c700e95b31aac4d72c7849dd06f6d6d0bab9d5e7a4bb031e9';
const rounded=x=>+x.toFixed(7);

export async function cover(v){
  const r=v.log[1],f=r.cover,n=v.eye;
  eq([r.screen,r.titleSteps,r.veil.dark,r.night,r.title,r.summaryLine,r.reports],
     ['title',60,0,0,noReport,'',[]]);
  eq([f.frame,f.gl.length],[r.count,2]);
  assert(f.url.startsWith('data:image/png;base64,'));
  const png=Buffer.from(f.url.slice(f.url.indexOf(',')+1),'base64');
  const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[n*2,n,3]);
  eq(f.gl,[0,1].map(i=>gl(data,n,i)));
  assert(f.gl.every(g=>g.lit>0));
  return {rgb:sha(data),data};
}

function matrix(r,scale){
  const {matrix:m,size}=r.face;
  eq([size,m.length],[[width,height],16]);assert(m.every(Number.isFinite));
  const axis=i=>Math.hypot(...m.slice(i,i+3));
  eq([0,4,8].map(i=>rounded(axis(i))),[scale,scale,1]);
  // Normalise only the width and height axes. Translation, orientation
  // and depth must match the real old screen, including the dawn text.
  return m.map((x,i)=>rounded(i<8?x/scale:x));
}

export async function replay(v,p,e,expected){
  eq(v.mode,p.mode);
  const m=base(p.mode),previous=v.mode!==m;
  eq([expected.game,expected.manifest],previous?[prior,oldManifest]:[game,id]);
  if(m==='probe')return probe(v,p,e,expected);
  const stats=await verifyNight({...v,mode:m},{...p,mode:m},e,expected);
  eq([stats.steps,stats.caughtBy,stats.next],[ends[m],byName[m],[2,1181,15]]);
  const faces=[],saved=[];
  for(const r of v.log){
    eq(!!r.face,r.screen==='title'||r.screen==='words',m+' screen '+r.i);
    if(r.face){
      const scale=!previous&&r.screen==='title'?1.8:1;
      faces.push([r.i,r.screen,matrix(r,scale)]);
      if(!r.night)eq(r.title,noReport);
    }
    if(r.cover)saved.push(r.i);
  }
  eq(saved,m==='bull'?[1]:[]);
  eq(faces.filter(f=>f[1]==='title').map(f=>f[0]),[0,1,v.log.length-4,v.log.length-3]);
  eq(faces.some(f=>f[1]==='words'),m==='bull');
  const [wait,press,release]=v.log.slice(-3);
  eq([wait.title[1],wait.summaryLine],[stats.line,stats.line]);
  eq([wait.title[0],...wait.title.slice(2)],noReport);
  for(const r of [press,release]){
    eq([r.screen,r.title,r.reports,r.summaryLine,r.result,r.seed,r.wheel.work],
       [null,[],wait.reports,stats.line,null,1181,null]);
  }
  return {...stats,anchors:hash(faces),cover:saved.length?(await cover(v)).rgb:null};
}

export function paired(visits){
  eq(Object.keys(visits),order);
  const stable=v=>v.log.map(r=>[r.i,r.controls,r.game,r.t,r.seed,r.head,r.rig,r.actors,r.nightClock,
    r.reports,r.alerts,r.grasp,r.recorder,r.signal,r.veil,r.tabletWords,r.prompt,r.pulses,r.fit,
    r.catch,r.caught,r.light,r.closing,r.title,r.screen,r.summaryLine,r.result]);
  return names.map(m=>{
    const a=visits[old(m)],b=visits[m];
    eq([a.summary.game,b.summary.game],[prior,game]);
    eq([a.card,a.version,a.commands,a.program,a.shots.length],[b.card,b.version,b.commands,b.program,b.shots.length]);
    const same=(getter,key)=>{const h=hash(getter(a));eq(h,hash(getter(b)),m+' '+key);return h;};
    const trace=same(stable,'inputs, body, reports and head');
    const rules=same(v=>[v.beats,v.nextBeats,v.first,v.final,v.interruption],'steps');
    const shutter=same(v=>v.cameras,'cameras');
    const eyes=same(v=>v.shots.map(s=>[s.step,s.index,s.age,s.draw.eyes]),'eyes');
    const anchors=same(v=>v.log.filter(r=>r.face).map(r=>[r.i,matrix(r,v===b&&r.screen==='title'?1.8:1)]),'placement');
    const outside=[],titles=[];
    for(const [i,s] of b.shots.entries()){
      const r=b.log[s.index],left=a.shots[i].frames[0],right=s.frames[0];
      eq([left.mode,right.mode],['live','live']);
      if(r.phase==='title'){
        titles.push([r.titleSteps,left.rgb,right.rgb]);
        if(r.titleSteps===61)assert.notEqual(left.rgb,right.rgb);
      }else{
        eq(left.rgb,right.rgb,m+' '+s.step+' at '+(s.age??0));
        outside.push(right.rgb);
      }
    }
    eq(titles.map(t=>t[0]),[1,61]);
    return {m,packets:a.log.length,trace,rules,shutter,eyes,anchors,outside:outside.length,same:hash(outside),titles};
  });
}
