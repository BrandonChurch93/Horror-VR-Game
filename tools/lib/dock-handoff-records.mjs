// R441: SHA-256 seals from 1e0ea44, before the hunt-warning correction.
// Per route: hash([controller commands, rule inputs, 60 Hz track,
// every rules snapshot, all events/cues]), each component itself hashed.
// Only the exact new notifications are removed, at the one verified step.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {get} from './van-entry-read.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
const prior={
  wait:'50a51f01d17aa87dc3c7844f89d6bffe1ca1f9839194ca2432fc67f179607a60',
  decoy:'9e944407b1eb9b84d0d7f8c95c1c8568d56831aa4301abe84eab21130be4b2c1',
  patrol:'1adde5aa2b0eb5aea2e6081145aed4d0907bb2cee947c47597bc3584002fa6ae',
  outside:'d5e34efebaacda848809faaa2110c57a8cd1a9c366855f414a3298b5b8531385',
  sprint:'cafb9ef1d5d50f9f74d9bd8282766bf00c0226107c0414f96a3d9b25a6191ca6',
  brake:'6a6846b43d56b484dac8e2f8ba76decfa755a7955945297cc994840618e60776',
  carry:'2337d6676b7f0b7179ed4edc6ffcc627605af51a2c0e7479c32d97bed5926cc3',
  walk:'10c6260d01e6278af60aa6bcd99433d535123905bd8a7defde68bf22dae4124b',
  holdWalk:'6e25d3423c058265990e009ede1dd15fb9a523154447cb8023479b95140a9d4c',
  sneak:'e2dbdeb7d31e7138e2f4c198a18b12c59b1bb8d118539ee7de47bbe38b084f4e',
  quiet:'5d7c046f972f1b0774979e1b18495dc01a7d3d8251b387216ca786aa0df74bf8',
  turn:'efa9e4ccf2ece2d6ec4dec0131b48753b4f7f6a508b691ca95ac3c6174901e26',
  stop:'d0dd6d9bae3525743723c42074c219facb952b50ff5e589428d8931a976c890b',
  search:'b8e14fe7a93b1b2fee9243c2a77fc46fe7dac2f98512a14b532ef90ebb851c7a',
  again:'244e1702a001284f591189d9f823b03f446dcbdf88e4dd037f52a43103bbe5d2'
};
const saved=[
  ['sprint','van-sprint','f170152a6d1fbe41e4c7b3b128bc1cbdb4a5083ace60d4283f40d7e70e2a00d6'],
  ['brake','van-walk','54e8adb234bde9863bf74f1aa75199ad8a5e452a8f52f9292d3689d6f6fa19bd'],
  ['turn','right-new','aa525b8b758871fd9ace6833d6569ea80b05eb4b913151b3bbc1abe2f2a92c2c'],
  ['turn','entry12','c4b6555473442eb804c7ea37a0e31fc32c08a8d6e7c992804b232f3f11eac92a'],
  ['stop','side-35','cb1b96cbea67008ca239eddb4d063b5cb5db8fc7f0b6002a8ebba8e4a75c1ea1'],
  ['stop','side-12','275410a0dce618b538edc51faaf68c03ea2a0b8a98d9a03a4276707abd0e9f44']
];
export function verifyPath(k,v,beats){
  eq(hash([v.commands,v.inputs,v.track,hash(v.state),hash(beats)]),prior[k],
    k+': controls, 60 Hz track, rules, or non-warning output differ from 1e0ea44');
}

// The emulator converts the head and controller poses to single precision.
// A sub-micrometre allowance is limited to fields measured on these six
// recordings. Never round rule decisions, timing, event or sound data.
function compare(a,b,path,delta){
  if(a===b)return;
  if(typeof a==='number'&&typeof b==='number'){
    const tolerance={
      'input.fx':5e-8,'input.fy':5e-8,'input.fup':5e-8,
      'input.y':1e-8,'witness.guard.*':1e-8,
      'input.throws.*.x':3e-7,'jar.*':3e-7
    }[path];
    const error=Math.abs(a-b);
    assert(error<=tolerance,path+': '+a+' vs '+b);
    delta[path]=Math.max(delta[path]??0,error);return;
  }
  assert(a&&b&&typeof a==='object'&&typeof b==='object',path);
  eq(Array.isArray(a),Array.isArray(b),path);
  eq(Object.keys(a).sort(),Object.keys(b).sort(),path);
  for(const k of Object.keys(a))compare(a[k],b[k],(path?path+'.':'')+(Array.isArray(a)?'*':k),delta);
}

export function recordings(root,k,v,beats){
  if(!root)return [];
  return saved.filter(([route])=>k===route).map(([,name,id])=>{
    const {data,record}=get(join(root,name),'visit');
    eq([record,data.commands,data.beats.length],[id,v.commands,beats.length],name);
    const delta={};
    JSON.parse(JSON.stringify(beats)).forEach((q,i)=>compare(q,data.beats[i],'',delta));
    return {name,record,steps:beats.length,delta};
  });
}
