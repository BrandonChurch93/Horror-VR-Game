// R665. Same probe, audit sequence, controller replay and ending checks
// as R664. Pin the actual trial rather than identifying it as the old game.
import assert from 'node:assert/strict';
import {split} from './daybreak-route.mjs';
import {verifyNight} from './daybreak-check.mjs';
import {replay as probe} from './relay-office-check.mjs';
import {game,manifest} from './stoop-id.mjs';
import {sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;

export async function replay(v,p,e,expected){
  eq([v.mode,expected.game,expected.manifest],[p.mode,game,manifest]);
  if(p.mode==='probe')return probe(v,p,e,expected);
  assert(p.parallax);eq(sha(p.code),p.program);
  const stats=await verifyNight(v,p,e,expected);
  for(const s of v.shots){
    const r=v.log[s.index],test=s.step>split&&r.phase==='night';
    eq(!!s.audit,test);
    if(!test)continue;
    const {counts,meshes,reads}=s.audit;
    eq([reads,s.actor,r.game.phase,r.game.torch,s.draw.drawn,s.frames[1].copy,s.frames.at(-1).copy],
      [2,0,'free',false,false,'live','live']);
    eq(Object.keys(counts),['rooms','joined','greybox','props','night things']);
    eq(Object.values(counts).reduce((a,b)=>a+b,0),meshes);
    assert(counts.rooms>0&&counts['night things']>0&&s.omitted>0);
  }
  return stats;
}
