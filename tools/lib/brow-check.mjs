// The H17 experiment may add pictures, not a new input, decision,
// camera, pose or ordinary frame. Compare images by packet, not by
// step alone: the night counter is frozen during the dawn sequence.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {reopen} from './brow-run.mjs';
import {evidence,views} from './brow-live.mjs';
import {lightModes,receipt} from './brow-light.mjs';
import {engine} from './dock-throw-replay.mjs';
import {match} from './casket-check.mjs';
import {tape} from './casket-live.mjs';
import {pairs,replay} from './effigy-check.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export async function verify(q=reopen()){
  const {v,p}=q,base=q.control?.base??q.base,prev=base.visits.veil;
  const diagnostic=q.control?[...evidence,...lightModes]:evidence;
  eq(p.fitting,q.control?views:undefined);
  const e=await engine(),summary=base.record.summary;
  const before=pairs(base.visits);
  // Also reopen the sprint. It is a saved R676 control on this very
  // package, not a second XR browser launched by the lid experiment.
  const dash=await replay(base.visits.dash,tape('dash'),e,summary);
  const veil=await replay(v,p,e,summary);
  const endings=[dash,veil].map(x=>[x.steps,x.packets,x.clock,x.proof.report.caughtBy,
    x.proof.report.jobsFixed,x.proof.report.hides,x.next]);
  eq(endings,[[36406,1261,'5:03 AM','statue',3,3,[2,13,15]],[43186,1560,'6:00 AM',null,3,4,[2,13,15]]]);
  for(const s of base.visits.dash.shots)await base.layers('dash',s);
  const selected=[],extra=[],matched=[];
  for(const s of v.shots){
    const r=v.log[s.index],b=await q.layers(s),t=prev.shots.find(a=>a.index===s.index);
    if(q.control)receipt(s,p.plinth);
    if(b.held)assert(b.live.equals(b.held)&&b.live.equals(b.again));
    if(views.includes(s.step)){
      eq([r.game.phase,r.player.hidden,r.hide.on,r.veil.dark,r.veil.cut,r.game.torch,r.figures[0].shown],
        ['hidden','H17',true,0,0,false,true]);
      eq([s.step,r.actors[0].mode],[s.step,s.step===38085?'goto':s.step===38836?'patrol':'search']);
      for(const m of diagnostic)assert(b[m],m);
    }
    if(!t){extra.push(s.step);continue;}
    const old=await base.layers('veil',t);
    const frames=s.frames.filter(f=>!diagnostic.includes(f.mode));
    eq(frames.map(f=>f.mode),t.frames.map(f=>f.mode),s.label);
    for(const {mode} of frames){
      assert(old[mode].equals(b[mode]),s.label+' '+mode+' previous pixels');
      matched.push([s.index,mode]);
    }
    selected.push({...s,frames});
  }
  eq(extra,[38131,38191]);
  const identical=match({...v,shots:selected},prev,'veil',false);
  eq([matched.length,identical.shared,identical.packets,v.shots.length,veil.frames],
    [76,25,1560,27,q.control?146:110]);
  const result={digest:q.digest,game:summary.game,manifest:summary.manifest,reference:base.digest,
    commands:p.commands,program:p.program,common:before,identical,extra,matched:matched.length,
    keys:hash(matched),samples:v.shots.length,layers:veil.frames,endings,pull:veil.walk.pull,
    reports:[dash,veil].map(t=>t.proof.report),sim:veil.sim,callbacks:veil.callbacks,body:veil.body,beats:veil.actual};
  console.log('Routes',JSON.stringify(result));return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await verify();
