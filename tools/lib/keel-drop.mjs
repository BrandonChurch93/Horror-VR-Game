// R775. A possible replacement for the ten existing INSTANCES, not the
// separate iron chain. No extra meshes, switches, materials or callbacks.
// This returns source for the test loader and Vite, never a disk edit.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const file='src/game/things.js';
export const stock='c1fd6d4d63b2768ff73805740c1dc2eb633343c711ee4ee144a484616f7b3a3c';
export const revision='5dc02c9fe8d5ee7dd887ec736442b339dba808c63cd1942ea2367d1749aad7b6';
export const pins={
  [file]:stock,
  'src/game/game.js':'4024d1b3245f5c84e761f9eba6fe801cc71dc51f328f933db5d0d69521275488',
  'tools/lib/matins-room.mjs':'0b5681dad514dc0c1ac65c621735515304d1b63bba84c7ce2cbc780689840c8a',
  'tools/lib/matins-input.mjs':'b41269b1daeb763218c0faf88495a1f99f4676ee306b954221fef03831a7ede0',
  'tools/lib/matins-check.mjs':'c86208c4bd050f15adbefb765a18b04c0030a17afa4f8bb227535b0a7f15723b',
  'tools/lib/matins-depth.mjs':'1600fce90393c09122f60d953b9756678e75216920bb51c368afa2808df235bd',
  'tools/lib/shackle-contact.mjs':'00f2baceaa165877f6e221dec5e4db71a6a57d29f1afa4cb992571468c0d089e',
  'tools/lib/redial-metal.mjs':'155b7a530a97c4f9f4a896ab84f23f68be4cc85e39d22fe33ef04e1fa50ea781'
};
export function clean(root='.'){
  for(const [p,pin] of Object.entries(pins)){
    const path=resolve(root,p);eq(realpathSync(path),path);
    eq(sha(read(path)),pin,p);
  }
}
export function once(code,from,to){
  eq(code.split(from).length,2,from);
  const out=code.replace(from,()=>to);
  eq(out.split(to).length,2);eq(out.replace(to,()=>from),code);
  return out;
}
// Keep the lock's full 160 x 200 x 90 mm silhouette. At 300 mm below
// the anchor its top is 200 mm down. Leave 0.25 mm at the middle link.
// The panes stand 20 mm proud. Clear those, the back half of the links
// and the same assembly tolerance. The anchor remains the camera mark.
const edits=[
  ['Math.sin(i / 8 * Math.PI) * -0.18, 0]', 'Math.sin(i / 8 * Math.PI) * -0.16475, 0]'],
  ['at: [0, -0.3, 0], rz: 0', 'at: [0, -0.3, -0.01], rz: 0'],
  [`    const e = drop * drop, frame = frameAt(doors.x, 1.15 - 1.1 * e, doors.z, 0, e * 1.3);
    chain.position.y = 1.15 - 1.1 * e; chain.rotation.x = e * 1.3;`,
   `    // The lock is 20 mm thicker than the links. Its 10 mm local offset
    // rotates upwards so both backs settle flat at the same instant.
    const e = drop * drop, y = 1.15 - (1.15 - 0.035) * e, tilt = e * Math.PI / 2;
    // The camera reads chain.position.z. Move only the visible pieces.
    const frame = frameAt(doors.x, y, doors.z - 0.05525 - 0.18 * e, 0, tilt);
    chain.position.y = y; chain.rotation.x = tilt;`]
];
export function source(root='.'){
  clean(root);
  const input=read(resolve(root,file),'utf8');
  let out=input;
  const lo=input.indexOf('  // ---- the chain on the front doors.'),hi=input.indexOf('  hang(0);',lo);
  assert(lo>0&&hi>lo);
  for(const [from,to] of edits){
    assert(input.indexOf(from)>lo&&input.indexOf(from)+from.length<hi);
    out=once(out,from,to);
  }
  assert(out.startsWith(input.slice(0,lo))&&out.endsWith(input.slice(hi)));
  eq(sha(out),revision);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const js=source();console.log(file,stock,sha(js),Buffer.byteLength(js));
}
