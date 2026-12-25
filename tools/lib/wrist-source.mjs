// R684. A controlled, in-memory change of arm pose, NOT a new game version.
// B starts from the installed run. C starts from R683's shoulder test.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {sha} from './listener-walk.mjs';
import {cross,load} from './dusk-posture.mjs';
import {rigBuild,trial as shoulder} from './sidestep-build.mjs';

const eq=assert.deepStrictEqual;
const installed=readFileSync('src/creatures/standins.js','utf8');
eq(sha(installed),'1d25e08af23a291cf9d03cad61b9633121abf3cf8b34b97ec479a15445390811');
eq(sha(cross),shoulder);
function sleeves(text){
  const sub=(old,next,count=1)=>{
    eq(text.split(old).length,count+1,old);
    text=text.replaceAll(old,next);
  };
  // Record on the same body step as contact. Do not rely on whether
  // either eye saw the preceding frame, or the time of the last paint.
  sub('fold: 0, has: false','fold: 0, running: false, has: false',2);
  const before='      if (i === 0 && (c.lit || !c.awake)) return;';
  sub(before,`      if (i === 0) s.running = c.awake && !c.lit && speed > 0.05 && (c.mode === 'chase' || c.mode === 'hunt');
`+before);
  sub('    if (!s.fold) return null;',`    // Upright: keep just the swing. A folded catch owns the whole pose.
    if (!s.fold) return s.running ? { arms: r.arms.map(a => a.quaternion.clone()) } : null;`);
  sub('if (i === 0 && pose) {','if (i === 0 && pose?.body) {');
  // Return to the original endpoint exactly, including floating-point
  // roundoff. Leave the entire path of a folded catch as it was.
  sub('if (pose) { hangs.applyQuaternion','if (pose && (pose.body || e < 1)) { hangs.applyQuaternion');
  return text;
}
export const sources={B:sleeves(installed),C:sleeves(cross)};
export const seals={
  B:'140b802181153e771f552b7e58773a713e30186adc1f9e4719a91ab722305ae2',
  C:'223bf5ac7922a9582f93691caa61f2d76c645a4c4d594b1957bd39fe89a932ad'
};
for(const tag of ['B','C'])eq(sha(sources[tag]),seals[tag]);
export const maker=tag=>load(sources[tag]);
export function wrist(tag,root='.'){
  assert(['B','C'].includes(tag));
  return rigBuild(root,sources[tag],seals[tag],'Sleeves'+tag);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  for(const tag of ['B','C']){
    eq(typeof await maker(tag),'function');
    console.log(tag,seals[tag]);
  }
}
