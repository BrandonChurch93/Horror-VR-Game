// R727. The player sees one frame per packet. Count every extra, stopped
// drawing before comparing the live logs. Nothing in this file runs in XR.
import assert from 'node:assert/strict';
import {hash,sha} from './listener-walk.mjs';
import {before,first,ends} from './clasp-live.mjs';
import {prefix} from './clasp-check.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {schedule as stock,current as recorded} from './taper-run.mjs';
import {marks} from './hem-sight.mjs';
import {moving} from './hem-turn.mjs';
import {poses,added,layers,schedule} from './ledge-live.mjs';
import {current} from './ledge-build.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const prompt='Left grip on the edge, pulled open: hide in here (Upright sarcophagus)';
const close=(x,y,why)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-10,why+': '+x+' vs '+y);
function same(x,y,where){
  if(hash(x)===hash(y))return;
  const keys=new Set([...Object.keys(x),...Object.keys(y)]);
  const diff=[...keys].filter(k=>JSON.stringify(x[k])!==JSON.stringify(y[k]));
  assert.fail(where+' changed '+diff.join(' '));
}

// Check the extra probes against the original frame numbers. Then give
// the legacy verifier a view without just those probes. All fourteen new
// photographs (live, held, bare, pursuer and again) remain in that view.
function audit(v,reference,hem){
  const log=[],shots=[],at=new Map(v.shots.map(s=>[s.index,s]));
  let probes=0;
  for(const r of v.log){
    const s=at.get(r.i),offset=probes;
    log.push({...r,count:r.count-offset});
    if(!s)continue;
    const extra=v.mode==='beam'?layers(s.step):[],frames=[];
    if(extra.length){
      const orig=reference.log[r.i],last=hem.log[r.i];
      eq(s.frames.map(f=>f.mode),['live','held','bare','pursuer',...extra,'again']);
      eq([s.actor,s.draw.drawn,s.draw.eyes.length,r.game.steps],[0,false,2,s.step]);
      const y=orig.board.y;
      close(y,r.head.y+XR.words.prompt.up,'ordinary anchor');
      eq(Object.keys(s.heights),extra);
      for(const name of extra){
        const pos=name.startsWith('hem')?last.board.y:y;
        close(s.heights[name],pos,'redraw '+s.step+' '+name);
      }
      if(!extra.includes('hem'))eq(orig.board,last.board);
      close(s.draw.board.world[13],r.board.y,'live height');
    }else assert(!s.heights);
    for(const [j,f] of s.frames.entries()){
      const a=f.draws;
      eq([f.frame,a.error,a.omit,a.skipped,f.gl.length],[r.count+j,0,false,0,2]);
      assert(a.canvas>0);
      if(f.copy!==null){
        const orig=s.frames.slice(0,j).find(q=>q.mode===f.copy);
        assert(orig&&orig.copy===null);eq([f.gl,f.rgb],[orig.gl,orig.rgb]);
      }
      if(!extra.includes(f.mode)){frames.push({...f,frame:f.frame-probes});continue;}
      const remove=f.mode.endsWith('Out');
      eq(a,s.frames.find(q=>q.mode===(remove?'pursuer':'held')).draws);
      probes++;
    }
    shots.push({...s,frames});
  }
  const expect=v.mode==='beam'?poses.reduce((a,k)=>a+layers(k).length,0):0;
  eq(probes,expect);
  return {projected:{...v,log,shots},probes};
}

// The two earlier recordings both contain the *logs* of all twenty
// poses, but only six images. Prove that only the board moved, and
// check diagnostic images against the original true draws where possible.
function controls(a,b,hem){
  const x=a.v,y=b.v,live=new Map(b.observations.map(o=>[o.s.index,o]));
  const old=new Map(a.observations.map(o=>[o.s.index,o]));
  const lower=new Map(hem.observations.map(o=>[o.s.index,o]));
  const seen=[],fresh=[],checked=[],reset=[];
  let diff=0,matched=0,reads=0,pairs=0,previous=null,drop=null;
  for(const [i,r] of x.log.entries()){
    const t=y.log[i],k=r.game.steps,why=x.mode+' '+i+' at '+k;
    const changed=x.mode==='beam'&&poses.includes(k),ob=live.get(i),prior=old.get(i);
    const extra=changed&&added.includes(k);
    eq([t.count,!!ob],[r.count+diff,!!prior||extra],why);
    const normal={...t,count:r.count};
    if(extra){
      const d=t.draws;
      eq([d.error,d.omit,d.skipped],[0,false,0],why);
      eq(r.draws,{...d,omit:true,canvas:0,skipped:d.canvas},why);
      normal.draws=r.draws;fresh.push(k);
    }
    if(changed){
      eq([r.phase,r.game.phase,r.game.focus,r.game.torch,r.game.tablet,r.tablet,r.prompt,r.lines],
        ['night','free',{kind:'hide',i:16},true,false,false,prompt,[prompt]],why);
      eq({...t.board,y:r.board.y},r.board,why);
      eq([t.board.fits,t.inside.map(a=>[a.ahead,a.whole])],[true,[[true,true],[true,true]]],why);
      if(previous===null||previous!==r.board.yaw){
        // The game follows the raw headset pitch here. head.pitch is
        // decomposed from the rendered eye transform for image analysis.
        // It is not the input that words.frame received on this free step.
        drop=Math.min(.27+XR.words.prompt.height/2,.27/Math.cos(Math.min(0,r.game.pitch)*Math.PI/180));
        previous=r.board.yaw;reset.push(k);
      }
      close(r.board.y-t.board.y,drop,why+' drop');
      close(r.board.y-hem.v.log[i].board.y,moving.includes(k) ? .18 : 0,why+' earlier test');
      normal.board=r.board;normal.inside=r.inside;seen.push(k);
    }
    same(normal,r,why);
    if(!ob)continue;
    const {s,b:out}=ob;
    if(prior){
      const {s:u,b:rgb}=prior;
      for(const f of u.frames){
        const other=s.frames.find(q=>q.mode===f.mode);assert(other);
        reads++;
        if(rgb[f.mode].equals(out[f.mode])){
          eq({...other,frame:f.frame},f,why);matched++;
        }else assert(changed&&['live','held','pursuer','again'].includes(f.mode),why+' '+f.mode);
      }
      if(!changed){same({...s,frames:u.frames},u,why);pairs++;}
      else{
        const {heights,...shot}=s,board=s.draw.board;
        const world=board.world.slice();world[13]=u.draw.board.world[13];
        same({...shot,draw:{...shot.draw,board:{...board,world}},frames:u.frames},u,why);
        const h=lower.get(i);
        eq(s.draw.eyes,h.s.draw.eyes);
        const label=moving.includes(k)?'hem':'stock';
        for(const [actual,want] of [[out.stock,rgb.live],[out.stockOut,rgb.pursuer],
          [out[label],h.b.live],[out[label+'Out'],h.b.pursuer],[out.bare,rgb.bare],[out.bare,h.b.bare]]){
          assert(actual.equals(want),why+' stopped redraw vs saved live');
        }
        checked.push({k,stock:sha(rgb.live),hem:sha(h.b.live),now:sha(out.live)});
      }
    }
    diff+=s.frames.length-(prior?.s.frames.length??1);
  }
  const beam=x.mode==='beam';
  eq([seen,fresh,checked.map(c=>c.k),reset],beam?[poses,added,marks,[38970,38996,39002,39008,39014]]:[[],[],[],[]]);
  eq(diff,beam?added.length*4+poses.reduce((a,k)=>a+layers(k).length,0):0);
  return {seen,fresh,checked,reset,reads,matched,pairs,oldShots:old.size,extraFrames:diff};
}

export function compare(mode,a,b,hem,build){
  const x=a.v,y=b.v,p=schedule(mode),ctx={seed:7,count:first,tape:before};
  const opts={seed:7,hide:p.caught?null:'H17'};
  const {projected,probes}=audit(y,x,hem.v);
  const prior=displays(x,stock(mode),recorded,ctx),visit=displays(projected,p,current,ctx);
  const extra=mode==='beam'?added.length:0;
  eq(visit,{...prior,shots:prior.shots+extra,frames:prior.frames+5*extra});
  const end=ending(y,p,opts);eq(end,ending(x,stock(mode),opts));
  eq(Object.keys(x),Object.keys(y));
  for(const k of Object.keys(x)){
    if(!['summary','script','requests','log','shots','program'].includes(k))eq(hash(y[k]),hash(x[k]),mode+' '+k);
  }
  eq(prefix(y),prefix(x));
  eq([y.interruption.step,y.interruption.result.win,y.interruption.result.caughtBy,y.interruption.result.jobsFixed],
    [ends[mode].last,mode==='beam',ends[mode].who,3]);
  const verified=controls(a,b,hem);
  eq(verified.reads,prior.frames);
  eq(visit.frames+probes,y.shots.reduce((s,t)=>s+t.frames.length,0));
  const {line,next,endT}=end;
  return {mode,...visit,frames:visit.frames+probes,probes,...verified,received:network(y,build),
    commands:p.commands,program:p.program,beats:hash(y.beats),log:hash(y.log),line,next,endT};
}
