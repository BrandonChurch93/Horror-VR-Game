// R717. Reject before browser playback. Check exactly which writing
// of XR state is proposed, and preserve both physical eye guards.
// node tools/lib/davit-check.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {scope as originalScope} from './quay-scope.mjs';
import {proposal as height} from './quay-source.mjs';
import {davit,proposal} from './davit-source.mjs';

const eq=assert.deepStrictEqual;
export const trial='c5cad482f8e71a9b14f736bc6e3867eb1d3de6b960a7ae58d5afb71d9b423071';
export function scope(){
  const code=proposal();
  eq(sha(code),trial);
  // Account for every byte added to the height-only experiment. In
  // particular nothing may replace the physical lens or entry checks.
  function remove(s,mark,added){
    const token=mark+'\n'+added;
    eq(s.split(token).length,2,mark);
    return s.replace(token,()=>mark);
  }
  let s=remove(code,'  let stoppedAtVan = null;',
    '  let unbend = null;\n  function releaseNeck() { if (unbend) unbend(); unbend = null; }');
  for(const mark of ["  session.on('leave', () => {",'  function frame(dt) {'])
    s=remove(s,mark,'    releaseNeck();');
  s=remove(s,'    _m.copy(_f0).invert().multiply(root.matrix).premultiply(_f1).decompose(root.position, root.quaternion, _s);',
    '    if (stoppedAtVan && who === 1) unbend = davit(G.creatures.rigs[who], stoppedAtVan, caughtFrom, v.pos, _f1, face, w, c);');
  eq(s,height()+'\n'+davit.toString()+'\n');
  const unit=originalScope();
  eq(hash(unit),'1bd43ac33e925ba42c57b812c354999739a6abccb960516e3d6af95eaa929b3c');
  return unit;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const guards=scope();
  console.log('Scope',hash(guards),JSON.stringify(guards),'Proposal',trial);
}
