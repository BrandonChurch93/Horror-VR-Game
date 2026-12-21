// Offline receipts for R495. No extra game run, rebuild or site access.
// The original R494 reader still owns the control, including its assets.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,lstatSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {inspect as old} from './van-right-read.mjs';
import {prompts} from './van-right-field.mjs';
import {reachRead} from './van-xr-pair.mjs';
import {packets,events} from './van-xr-read.mjs';
import {examine} from './van-xr-pixels.mjs';
import {mode,pins,basis,control} from './van-entry-live.mjs';
import {vanProposal} from './comfort-release.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
export function get(dir,name){
  const path=join(dir,name+'.json.gz');
  eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
  const b=read(path);
  return {record:sha(b),data:JSON.parse(gunzipSync(b,{maxOutputLength:8e6}))};
}
export function original(v){
  const shots=v.shots.map(({frames,...s})=>({...s,frames:frames.map(({image,...r})=>r)}));
  return {...v,shots};
}
// The control and proposal serve two different trees. Compare all keys,
// MIME types, lengths, methods, destinations and hashes, not request order.
// Allow the same optional double fetch of sight.u8 as the R493 reader.
export function network(a,b,degrees=12){
  assert([12,35].includes(degrees));
  const alt=degrees===12;
  eq([a.script,b.script,b.summary],[vanProposal.js,alt?pins.js:a.script,alt?pins:a.summary]);
  eq([b.errors,b.failed,b.blocked],[[],[],[]]);
  const asset=vanProposal.asset,expected=new Map();
  for(const r of a.requests){
    const q={...r};
    if(alt&&q.key===asset){
      eq([q.url,q.hash],['/'+asset,a.script]);
      q.key=pins.asset;q.url='/'+pins.asset;q.hash=pins.js;
    }else if(alt&&q.key==='index.html'){
      eq(asset.length,pins.asset.length);q.hash=pins.html;
    }
    if(expected.has(q.key))eq(q,expected.get(q.key));
    expected.set(q.key,q);
  }
  assert(expected.has('index.html')&&expected.has(pins.asset)===alt&&expected.has(asset)!==alt);
  const ids=new Map();
  for(const r of b.requests){
    eq(r,expected.get(r.key),'HTTP '+r.key);
    const n=1+(ids.get(r.key)??0);
    assert(n===1||(n===2&&/^assets\/sight-[-\w]+\.u8$/.test(r.key)));
    ids.set(r.key,n);
  }
  eq([...ids.keys()].sort(),[...expected.keys()].sort(),'missing or extra requests');
  return {responses:b.requests.length,distinct:ids.size,twice:[...ids].filter(x=>x[1]===2).map(x=>x[0])};
}
export async function readPair(game,controlDir,trialDir){
  const reference=await basis(controlDir);
  const a=await old(game,controlDir,'right-new');
  eq([reference.record,reference.observations],[a.record,a.observations]);
  eq(hash(a.photos),'dab5205f3a0b3b70491541ade3aef56a25a29d3d52b34fec56de50bd744fb8f6');
  const {record,data:v}=get(trialDir,'visit'),early=get(trialDir,'observations');
  eq(hash(original(v)),hash(early.data),'pre-pack observation record');
  eq([v.mode,v.control,v.summary,v.interruption,v.stop],[mode,control,pins,null,null]);
  const route=reference.route;
  for(const k of ['tape','commands','version','card','iwer','query','eye','before','first','final','device'])
    eq(v[k],a.v[k],k);
  const b={v,dir:trialDir,mode,route,record,observations:early.record,
    network:network(a.v,v),timing:packets(v,route),path:events(v),reach:reachRead(v,route),
    photos:await examine(v,trialDir)};
  return {a,b};
}
export function receipt(item){
  const {v,record,observations,network,timing,photos,reach}=item;
  return {record,observations,script:v.script,manifest:v.summary.manifest,network,timing,
    route:hash(v.log.map(r=>r.controls)),beats:hash(v.beats),eyes:hash(photos),boards:prompts(item),
    grip:{firstNear:reach.firstClose,request:reach.atGrip,notWhole:reach.outside.map(p=>p.step)}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,5);
  const {a,b}=await readPair(...process.argv.slice(2));
  console.log(JSON.stringify([a,b].map(receipt)));
}
