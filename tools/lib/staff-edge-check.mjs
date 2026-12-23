// R621. Use the original stopped colour buffers at native size. Compare
// the control to the first carry, then a separate local proposal to both.
// node tools/lib/staff-edge-check.mjs CARRY STOCK [PROPOSAL]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {basename,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from './trolley-right-live.mjs';
import {load,design} from './staff-listen-live.mjs';
import {replay,controls,pixels} from './staff-listen-check.mjs';
import {displays} from './staff-head-check.mjs';
import {visit} from './staff-edge-live.mjs';
import {candidate} from './staff-edge-trial.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {measure} from './sentry-exit-pixels.mjs';
import {layers} from './sentry-exit-live.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,n=640;
const log=v=>v.visits[0].log;
const label='Left trigger at the edge, pushed open: get out';
const both=f=>[0,1].map(f);
// Test the Listener from the actual game, not a substitute at the handle.
function overlap(live,missing,bare,e){
  let prompt=0,actor=0,shared=0;
  for(let y=0;y<n;y++)for(let x=0,p=3*n*(2*y+e);x<n;x++,p+=3){
    const has=b=>live[p]!==b[p]||live[p+1]!==b[p+1]||live[p+2]!==b[p+2];
    const ink=has(bare),figure=has(missing);
    prompt+=+ink;actor+=+figure;shared+=+(ink&&figure);
  }
  assert(prompt>0&&actor>0);
  return {prompt,actor,shared};
}
// Unlike the H11 route, at the first H6 squeeze the hand has NO
// measurable contribution, even with both the text and grip removed.
// Require that result in both eyes and don't assign a fictitious gap.
function firstSqueeze(live,items,e){
  const [bare,noHands,noEdge,neither,onlyWords]=items;
  assert(bare.equals(noHands)&&noEdge.equals(neither),'recheck the visibility of the gloves');
  const p=overlap(bare,noEdge,live,e);
  eq(p.actor,[6183,6932][e]);
  let lost=0,still=0;
  for(let y=0;y<n;y++)for(let x=0,k=3*n*(2*y+e);x<n;x++,k+=3){
    const shown=live.readUIntBE(k,3)!==onlyWords.readUIntBE(k,3);
    const grip=bare.readUIntBE(k,3)!==noEdge.readUIntBE(k,3);
    if(shown){assert(grip);still++;}
    if(grip&&!shown){assert(bare.readUIntBE(k,3)!==live.readUIntBE(k,3));lost++;}
  }
  eq(still+lost,p.actor);
  const grip={pixels:p.actor,overlap:p.shared};
  return {ink:p.prompt,grip,full:{...grip},still,lost,hand:{pixels:0,overlap:null,gap:null}};
}
async function audit(item,prior,control){
  const {v,dir,visit:id}=item;
  eq(v.config.rows,prior.config.rows);
  eq([v.first,v.final,hash(v.events),controls(v)],[prior.first,prior.final,hash(prior.events),controls(prior)]);
  const normalise=(q,state)=>{
    const {bounds,frame,clock,...fields}=q;
    return [clock-state.start.clock,control&&q.shell&&q.state==='hidden'?null:bounds,fields];
  };
  eq(hash(log(v).map(q=>normalise(q,v))),hash(log(prior).map(q=>normalise(q,prior))),'controller, actor or physics drift');
  const results=replay(v),counts=displays(v);
  eq([counts.probes,counts.callbacks,counts.frames,counts.redraws],[26,259,4,22]);
  const seen=await pixels(item,async(s,row,get,live)=>{
    const q=log(v).find(t=>t.step===s.step),see=s.step===2791;
    const r0=prior.shots.find(t=>t.step===s.step);
    if(!control&&r0)eq(row.rgb,r0.frames[0].image.rgb,'R620 live view');
    eq([q.spot,q.shell,q.hidden,q.cut,q.words,q.prompt,q.bounds.map(b=>b.whole),q.holding],
       ['H6',true,5,0,[label],label,[true,true],9]);
    if(!see)eq([q.edge.mode,q.edge.held,q.pad,q.pulses,q.use],['out',true,[1,1,0],s.step===3736?2:1,s.step===3736]);
    const {readings,texture,poses}=s.study;
    eq(poses.map(a=>a.slice(0,3)),[['xr words prompt',1000,1],['way edge inside',998,1]]);
    for(const [,,,m] of poses)assert(m.length===16&&m.every(Number.isFinite));
    eq(readings.map(r=>r.key),see?['text','restored']:layers);
    assert(texture.startsWith('data:image/png;base64,'));
    row.texture=sha(texture);row.distance=q.edge.d;row.board=poses[0][3].slice(12,15);
    const items=[];
    for(const [i,f] of readings.entries()){
      const k=f.key;
      eq([f.frame,f.hands>0,f.masks,f.draws.error,f.draws.skipped,f.draws.omit,f.draws.canvas>0,f.unlike>0],
         [q.frame+s.frames.length+i,k.includes('hands'),[k.includes('text')?2**31:1,k.includes('handle')?2**31:1],0,0,false,true,true]);
      const label=s.label+'-layer'+i,pair={label,frames:[s.frames[0],f]};
      const [base,layer]=await unpack(pair,name=>name===label+'.webp'?read(join(dir,s.label+'.webp')):get(name),n);
      assert(base.equals(live));items.push(layer);
    }
    assert(items.at(-1).equals(live),'restoration');
    row.bare=sha(items[0]);
    if(see){
      const [,absent]=await unpack(s,file=>read(join(dir,file)),n);
      row.listener=both(e=>overlap(live,absent,items[0],e));
      eq(row.listener.map(a=>a.shared),[0,0]);
    }else if(s.step===3731){
      row.grab=both(e=>firstSqueeze(live,items,e));
    }else{
      row.grab=both(e=>{
        // This sample contains no actor omission. Discard the R584
        // actor field: its paired grip and hand definitions are unchanged.
        const {statue,...info}=measure({r:{inside:q.bounds},normal:live,absent:live,items},e);
        eq(statue.pixels,0);return info;
      });
    }
    if(control){
      const prev=control.seen.find(t=>t.step===s.step),base=control.v.shots.find(t=>t.step===s.step);
      eq([prev.bare,prev.texture,prev.distance,prev.eyes,base.study.poses[1]],
         [row.bare,row.texture,row.distance,row.eyes,poses[1]]);
      // Every redraw with the words gone must have unchanged pixels.
      for(const [i,f] of readings.entries())if(f.key.includes('text'))eq(f.image.rgb,base.study.readings[i].image.rgb);
      assert(Math.abs(Math.abs(prev.board[0]-row.board[0])-.18)<1e-8,'displacement');
      eq(prev.board.slice(1),row.board.slice(1));assert(prev.rgb!==row.rgb);
    }
    console.log('Layer',control?'trial':'stock',s.step,JSON.stringify(row.grab??row.listener));
  });
  eq(new Set(seen.map(q=>q.texture)).size,1);
  const end=seen.at(-1).grab;
  if(!control)assert(end.every(e=>e.grip.overlap>0),'original defect not reproduced');
  const grips=seen.slice(1).every(q=>q.grab.every(e=>e.grip.overlap+e.full.overlap+e.lost===0));
  const gloves=seen.slice(1).every(q=>q.grab.every(e=>e.hand.pixels>0&&e.hand.overlap===0));
  eq(gloves,false);
  const receipt={id,counts,manifest:v.summary.manifest,results:hash(results),seen,grips,gloves};
  console.log('Edge verified',id,hash(receipt),'grips clear',grips,'gloves visible and clear',gloves);
  return {v,...receipt};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [start,stock,trial,...extra]=process.argv.slice(2);eq(extra,[]);
  const base=await build(),prior=load(start,design('quiet',basename(start)),base);
  const control=await audit(await visit('read',stock,base),prior.v);
  if(trial){
    const b=await candidate(base);
    await audit(await visit('read',trial,b),prior.v,control);
    b.site.clean();
  }
  base.site.clean();process.exit(0);
}
