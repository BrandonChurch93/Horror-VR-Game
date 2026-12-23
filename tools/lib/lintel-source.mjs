// R602. VR 505, Dec 22. Reconstruct the exact two proposed source
// files without writing them. Compare both the source and the result
// with the VR owner's hashes before allowing any build or dry test.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';

export const over=.29510979538496374;
const eq=assert.deepStrictEqual;
const digest=(s,git=false)=>createHash(git?'sha1':'sha256').update(git?'blob '+Buffer.byteLength(s)+'\0':'').update(s).digest('hex');
const edits=[
  ['hide',148,167,15842,
    'f5fba26fc26a0a39c729543fef56449168dce779','568341841b5818eb9cd15238d7953df274ef84b4d04b2927a90fde638608dd9c',
    '1e9842fd53b3d0cafd147a4ef934865e797e5d1f','92cc57d84159730bbe1fee8b043832c550822fba3cce20c0e477f63919c2c2b9',
    [
      "    // (R602, the lead, Dec 22: a trial) at a spot numbers.js names (`hide.over.spots`) the clear part of the front opening ends that high over the",
      "    // eyes, where the game's band ends lower. The top edge only: the black over it, the other edges, the dim and the side pane are as they were.",
      "    // Not with the slot (`byBand` false), an upright band or `hide.eye` off",
      "    const top = [w.byBand, !view(spot.kind).upright, XR.hide.eye !== false].every(Boolean) ? XR.hide.over?.spots?.[spot.code] : NaN;",
      "    if (Number.isFinite(top)) w.y[1] = Math.max(w.y[1], top);"
    ]],
  ['numbers',360,501,52659,
    '5190cd68238313d7b455f1ad3f8fcddbb9e7148f','1d80b87fe86d91546334169a78e3fadaca5ffe0effd2c2e02a650a05d7b6a609',
    '8f4ace0a1d4ae4fa0eb5aa201e88c23c15eb399c','a3cff94eb39217e6d1de4662f9cc0ecb5267a9bda93582f4647cc5e6e8977055',
    [
      "    over: {            // (R602, the lead, Dec 22: a trial) how high over the eyes the clear part of the front opening ends, at a spot named here",
      "                       // and at no other, where the game's band ends lower. The top edge only (hide.js, frame)",
      "      spots: {         // by the map's code of the spot: m over the spot's eye, on the front",
      "        H14: "+over+",   // the Sculpture court crate. STATED by the lead, from the trial crate's model alone: the under side of the board",
      "                       // over the gap, from the resting eye. The band's own top there: 0.2302 m (WORKED OUT). What a player sees: UNKNOWN",
      "      },",
      "    },"
    ]]
];
export function proposal(){
  return edits.map(([stem,at,lines,bytes,base,before,blob,after,insert])=>{
    const file='src/xr/'+stem+'.js';eq(realpathSync(file),resolve(file));
    const source=read(file,'utf8');
    eq([digest(source,true),digest(source)],[base,before],file+' original');
    const split=source.split('\n');eq(split.at(-1),'');
    eq(split[at-1],stem==='hide'?'    const w = opening(spot.kind), side = sideOf(spot, eye, w);':'    },');
    split.splice(at,0,...insert);
    const text=split.join('\n');
    eq([split.length-1,Buffer.byteLength(text),digest(text,true),digest(text)],[lines,bytes,blob,after],file+' VR 505');
    return {file,before,after,text};
  });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const {text,...record} of proposal())console.log('VR 505',JSON.stringify({...record,bytes:Buffer.byteLength(text)}));
}
