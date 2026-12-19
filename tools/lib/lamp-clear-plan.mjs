// Lead 967, R475. Change only the final 16 body inputs on the ordinary
// Lamplighter route. The rules still decide whether and when it catches.
import assert from 'node:assert/strict';
import {per,keySteps} from './catch-routes.mjs';
import {seq,meta,hit} from './lamp-jaw-route.mjs';

export const run=-per-1,release=run+8,lower=release+4,pixel=[452,16];
assert.deepEqual([meta.body+run,meta.body+release,meta.body+lower,seq.length],[3375,3383,3387,3391]);
export const input=seq.map((s,i)=>{
  const k=i-meta.body;
  if(k>=run&&k<release)return {...s,pace:'run',move:[0,1]};
  if(k>=lower)return {...s,crouch:true};
  return s;
});

export function schedule(xr,dense=false){
  // With no fractional step the last visible XR picture is at 84.
  const cut=keySteps.cut+Number(xr);
  const offsets=[run,release,lower,-1,0,1,2,3,4,5,6,9,12,16,20,hit,60,83,
    ...(xr?[84]:[]),cut,keySteps.return-1,keySteps.return];
  if(dense){
    // R476. Begin before the sprint; an earlier jump is not a cure.
    // Keep the old -4, -8 and contact-2 views at their original sizes.
    const every=Array.from({length:13-run},(_,i)=>run+i);
    return {cut,offsets:[-2*per,-22,-18,-17,...every,...offsets.filter(k=>k>12)],
      shots:[run,-1,0,2,hit,cut]};
  }
  return {offsets,cut,shots:[2,hit,cut]};
}

// One callback per input boundary. A controller button is never used
// to move the actor or the guard directly. Check that the game actually
// receives each edge, and save where its independent rig ended up.
export async function drive({offset,full,previous,run,release,lower}){
  const {left,right}=window.__headset.controllers,d=window.__court;
  // Holding the left stick is continuous. The right click is a toggle:
  // use it once even if every step of the descent gets its own picture.
  const running=previous>=run&&previous<release,click=previous===lower;
  left.updateAxes('thumbstick',0,running?-1:0);
  left.setButtonValueImmediate('thumbstick',Number(running));
  right.setButtonValueImmediate('thumbstick',Number(click));
  const f=await d.reach({offset,full});
  const s=window.__gameXR.state(),{wish,game,body,rig}=s;
  if(running)d.check(offset<=release&&wish.pace==='run'&&game.pace==='run','no run');
  if(previous>=release&&previous<lower)d.check(offset<=lower&&game.pace==='still'&&!wish.crouch,'no stop');
  if(previous>=lower&&offset<0)d.check(wish.crouch&&game.crouch,'did not stay low');
  d.check(s.counts.steps===f.steps&&s.counts.pictures===d.log.feed.at(-1).pic,'missed XR read');
  const controls={buttons:[left,right].map(c=>c.inputSource.gamepad.buttons[3].pressed),
    pace:game.pace,crouch:game.crouch,asked:wish.crouch,eye:body.eye,rig:rig.y};
  return {...f,controls};
}
