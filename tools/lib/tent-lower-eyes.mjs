// R635B. Check real letter shapes and actual RGB contribution in both eyes.
// node tools/lib/tent-lower-eyes.mjs PREFIX PACKAGE_LOG [brief lean ...]
// The three extra observations use the very same gestures at the same times.
// Do not count the extra layer redraws as extra nights or film frames.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {receipts} from './tent-lower-pair.mjs';
import {open,study} from './tent-eyes.mjs';
import {open as masked,extra} from './tent-lower-detail.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const paired=['brief','down','lean','before','after'];
const selected=[...paired,...extra],keys=['visible','clear','bare','edge','hand','panel'];
const blank=['Left grip on the edge, drawn aside: get out'];
const row=(v,k)=>v.shots.find(s=>s.label==='step-'+k);
function certify(item,b){
  const {v,visit,p}=item;eq(network(v,b),{requests:124,distinct:123});
  eq([v.eye,v.device,v.first.seed,v.summary,v.interruption.result.jobs],
    [640,'Meta Quest 3',32,b.summary,['J1','J12','J6']]);
  assert(!/swiftshader/i.test(v.version));assert(/SwiftShader/i.test(v.card),v.card);
  const seen=v.shots.filter(s=>s.ink);
  eq(seen.map(s=>s.step),p.study);eq(seen.length,p.study.length);
  return {visit,keys:p.study,world:hash(v.beats),commands:v.commands,version:v.version,card:v.card};
}
// The extra reader records the scene AFTER a normal live readback. Compare
// that source draw, every other displayed picture and every gameplay event.
// Ignore only title-time model arrival and diagnostic render counters.
function sameRun(live,detail,b){
  const a=live.v,c=detail.v;
  const l=certify(live,b),r=certify(detail,b);
  eq([l.version,l.card,l.world,l.commands],[r.version,r.card,r.world,r.commands]);
  eq([a.query,a.interruption,a.final,a.log.length],[c.query,c.interruption,c.final,c.log.length]);
  eq(a.beats,c.beats);
  const packets=v=>v.log.map(t=>[t.i,t.clock,t.controls,t.phase,t.game,t.player,t.actors,t.figures,t.edge,
    t.pulses,t.held,t.head,t.rig,t.torch,t.intent,t.tabletState,t.lines,t.board,t.inside,t.hide,t.veil,t.catch]);
  eq(hash(packets(a)),hash(packets(c)),'diagnostic changed a packet');
  const current=v=>v.shots.filter(s=>!s.part).map(s=>[s.index,s.step,s.clock,s.label,s.display.gl,
    s.frames[0].mask,s.frames[0].gl,s.frames[0].image]);
  eq(current(a),current(c),'diagnostic changed a live display');
  return {original:l.visit,observed:r.visit,packets:a.log.length,callbacks:a.beats.length,live:current(a).length};
}
function inView(lens,box){
  eq([lens.outlineCut,lens.letterCut,lens.lines.length],[false,false,2]);
  assert(lens.inset>0&&lens.lines.every(([x,y,a,b])=>x>0&&x<a&&a<640&&y>0&&y<b&&b<640));
  const [x,y,a,b]=box;assert(x>0&&x<a&&a<639&&y>0&&y<b&&b<639,'ink at the display edge');
}
async function effects(item,b,k){
  const {v,p}=item,s=row(v,k),t=v.log[s.index];
  const proof=certify(item,b),r=await study(item,k);
  eq([r.rgb,s.frames[0].gl,s.frames[0].words,t.torch.on,t.edge.held,t.game.phase],
    [s.frames[0].image.rgb,s.display.gl,blank,false,p.grip,'hidden']);
  eq([r.actor.id,r.ink.lenses.length,r.eyes.length],['listener',2,2]);
  const eyes=[];
  for(const [e,measured] of r.eyes.entries()){
    const lens=r.ink.lenses[e],{panel,coverage,edge,hand}=measured;
    inView(lens,panel.box);
    assert(panel.pixels>0&&panel.bright>0&&panel.pixels===panel.ink);
    assert(coverage.maskedByInk===0,'words hid the Listener');
    if(p.grip){
      assert(hand.pixels>0&&edge.pixels>0,'nothing to measure at the exit');
      eq([edge.ink,hand.ink],[0,0],'writing touches the grip or glove');
    }
    const pixels={};
    for(const part of keys)if(measured[part]){
      const {pixels:n,strong,ink}=measured[part];pixels[part]=[n,strong,ink];
    }
    eyes.push({pixels,coverage,inset:lens.inset,ink:lens.ink,fill:lens.fill,lines:lens.lines,box:panel.box});
  }
  return {proof,step:k,at:t.t,canvas:r.ink.canvas,head:t.head,pose:t.rig,actor:r.actor,drawn:r.drawn,
    grip:t.edge.held,travel:t.edge.d,wordY:t.board.y,gl:s.display.gl,rgb:r.rgb,raw:r.raw,draws:r.draws,eyes};
}
export async function inspect(prefix,key,builds){
  assert(selected.includes(key));const [a,b]=builds;
  const plain=open(prefix+'-trial-'+key,key,b.summary),add=extra.includes(key);
  const view=add?masked(prefix+'-detail-'+key,key,b.summary):plain;
  const stock=add?null:open(prefix+'-stock-'+key,key,a.summary);
  const detail=add?sameRun(plain,view,b):null,rows=[];
  for(const k of view.p.study){
    const current=await effects(view,b,k),original=stock?await effects(stock,a,k):null;
    if(original){
      const common=t=>[t.proof.commands,t.proof.world,t.proof.card,t.proof.version,t.canvas,t.step,t.at,
        t.head,t.pose,t.actor,t.drawn,t.grip,t.travel];
      eq(common(original),common(current));
      assert(current.wordY<original.wordY);
      if(!current.grip){
        eq(original.raw.bare,current.raw.bare,'different background or actor');
        for(const [i,r] of current.eyes.entries()){
          const previous=original.eyes[i];
          assert(r.pixels.visible[0]>previous.pixels.visible[0]&&
            r.coverage.maskedByShell<previous.coverage.maskedByShell,'no improvement');
          if(key==='lean'&&k===40201)assert(r.pixels.visible[1]>previous.pixels.visible[1]);
        }
      }
    }
    rows.push({key,k,detail,original,current});
  }
  assert(rows.length>0);return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,report,...which]=process.argv.slice(2),builds=receipts(report),all=[];
  for(const key of which.length?which:selected){
    const rows=await inspect(prefix,key,builds);
    for(const r of rows){all.push(r);console.log('View',JSON.stringify(r));}
  }
  if(!which.length){
    eq(all.length,10);
    eq([...new Set(all.map(r=>r.current.canvas))].length,1);
    for(const [a,b] of [['before','soon'],['after','late']]){
      const focus=k=>all.find(q=>q.key===k).current,u=focus(a),v=focus(b);
      eq([u.step,u.at,u.grip,u.travel,u.head,u.wordY],[v.step,v.at,v.grip,v.travel,v.head,v.wordY]);
    }
  }
  console.log('Views verified',all.length,hash(all));
}
