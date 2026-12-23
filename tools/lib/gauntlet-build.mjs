// R630, original Blender model for the N16 pickup only.
// node tools/lib/gauntlet-build.mjs package ROOT GAME [compare]
// node tools/lib/gauntlet-build.mjs record ROOT PIN watch out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {compare,receipt} from './service-build.mjs';
import {compileDelivery} from './between-build.mjs';
import {recordPinned} from './between-live.mjs';
import {compile as baseline} from './breaker-clear-build.mjs';
import {load,plan,original} from './gauntlet-lure.mjs';
import {sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const records='b6e558979406794094ab4faa9ad6ed269fa14165';
export const paths=['data/props.json','pipeline/blender/loose.py','public/props/gauntlet.glb'];
export const blobs=['d3e5ac9cee0834d915b9cda3d5329895300dff44','966c1f3fdfd25d06d546d52a7351d63cd1869226','a50189c9c4a7cd2d3d2d8ffcefa707b7f2b1c5eb'];
export const model='5c09c0d2dd3e3e82cf21108677a5945a059eca392e27b1a6ce61c7772cc2ab99';
export async function compile(root,game){
  if(game===original.game){
    const b=await baseline(root,game);eq(b.summary,original);return b;
  }
  const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8',maxBuffer:8e6}).trim();
  const [base,owner,...others]=git('show','-s','--format=%P',game).split(' ');
  eq([base,others],[records,[]]);
  for(const id of [owner,game]){
    const msg=git('show','-s','--format=%B',id).split('\n');
    const last='Co-authored-by: Perplexity <noreply@perplexity.ai>';
    eq([msg.at(-1),msg.filter(x=>x===last).length],[last,1]);
  }
  const props=id=>JSON.parse(git('show',id+':data/props.json'));
  const old=props(records),now=props(game),{gauntlet:g,...other}=now;
  eq(old.clang.place.length,8);
  eq(g.place,old.clang.place.filter(p=>p.code==='N16'));
  eq(g.place,[{code:'N16',x:10.9,y:0,z:28.7,room:'armour',rot:32}]);
  old.clang.place=old.clang.place.filter(p=>p.code!=='N16');eq(other,old);
  eq([g.box,g.night,g.copies,g.file,g.sha256,g.bytes,g.quads],
    [old.clang.box,true,true,'props/gauntlet.glb',model,116004,812]);
  const b=await compileDelivery(root,game,{records,owner,paths,blobs});
  eq([b.files.get(g.file).hash,b.files.get(g.file).b.length],[model,g.bytes]);
  return b;
}
export function compareModels(a,b){
  eq(a.summary,original);eq(b.summary.files,133);
  const files=new Map(b.files);
  assert(files.delete('props/gauntlet.glb'));
  return compare(a,{...b,files});
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,id,key,dir,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='package'){
    const b=await compile(root,id);
    if(key==='compare'){
      assert(dir,'Use a checkout of the earlier game as the last argument');
      const a=await compile(dir,original.game);
      console.log('Unchanged 130 files',compareModels(a,b));
      console.log('Stock receipt',JSON.stringify(receipt(a)));
      console.log('Trial receipt',JSON.stringify(receipt(b)));
    }else eq(key,undefined);
    console.log('Pinned package',JSON.stringify(b.summary));
  }else{
    const pin=id==='stock'?original:JSON.parse(read(id)),p=plan(key);
    if(op==='record'){
      const b=await compile(root,pin.game);eq(b.summary,pin);
      await recordPinned(dir,p,b,pin);
    }else eq(op,'read');
    const {visit,observations,v}=load(dir,key,pin);
    console.log(key,visit,observations,sha(p.code),v.log.length,v.beats.length,v.shots.length);
  }
}
