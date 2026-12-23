// R634A. Compile the VR owner's two-file delivery without writing a
// build. Compare all 131 other entries, including the R630 gauntlet.
// node tools/lib/tent-build.mjs package ROOT GAME compare OLD_ROOT
// node tools/lib/tent-build.mjs record ROOT PIN brief out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {receipt} from './service-build.mjs';
import {compileDelivery} from './between-build.mjs';
import {compile as earlier,model,blobs as gauntlet} from './gauntlet-build.mjs';
import {stock,plan,run} from './tent-sight.mjs';
import {pull,exits} from './tent-pull.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const records='c1bdc660d43e254b3914de455ebad6a40e8e8d7d';
export const owner='58052195a44c04088380eaac8d6049a037739f96';
export const game='47a18b3d4558f28f502bf1c8028e979dbad38b3a';
export const paths=['src/xr/hide.js','src/xr/numbers.js'];
export const blobs=['e3817451fc76df0ad691eebf22975cb7192ebc6f','9d0d622cbf2539d87472390cfb85be13f9485cd7'];
export const unchanged='f4fe9c85c2097b51c357f010a49c8886242b2fea0097560495e71ee380796ff4';
export async function compile(root,id){
  if(id===stock.game){
    const b=await earlier(root,id);eq(b.summary,stock);return b;
  }
  eq(id,game);
  const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
  eq(git('show','-s','--format=%P',records),stock.game);
  for(const rev of [records,owner,id]){
    const msg=git('show','-s','--format=%B',rev).split('\n');
    const last='Co-authored-by: Perplexity <noreply@perplexity.ai>';
    eq([msg.at(-1),msg.filter(s=>s===last).length],[last,1]);
  }
  const b=await compileDelivery(root,id,{records,owner,paths,blobs,existingGlove:gauntlet[2]});
  const f=b.files.get('props/gauntlet.glb');
  eq([f.hash,f.b.length,b.summary.tree],[model,116004,'0b1d8c9f78de06fdd50d211f3ad7b0550c6c7971']);
  return b;
}
export function compare(a,b){
  eq([a.summary,b.summary.game],[stock,game]);
  const rest=x=>receipt(x).rows.filter(([p])=>p!==x.summary.asset&&p!=='index.html');
  const first=rest(a);eq(first.length,131);eq(first,rest(b));
  const pin=hash(first.map(([p,,h])=>[p,h]));eq(pin,unchanged);
  for(const [k] of first)assert(a.files.get(k).b.equals(b.files.get(k).b),k);
  const page=x=>x.files.get('index.html').b.toString().replace(x.summary.asset,'ENTRY');
  eq(page(a),page(b));assert.notEqual(a.summary.js,b.summary.js);assert(a.iwer.equals(b.iwer));
  return pin;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,id,key,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='package'){
    const b=await compile(root,id);
    if(key==='compare'){
      const a=await compile(dir,stock.game);
      console.log('Unchanged 131 files',compare(a,b));
      console.log('Stock receipt',JSON.stringify(receipt(a)));
      console.log('Trial receipt',JSON.stringify(receipt(b)));
    }else assert(!key);
    console.log('Pinned package',JSON.stringify(b.summary));
  }else{
    eq(op,'record');const pin=JSON.parse(read(id));
    const b=await compile(root,pin.game);eq(b.summary,pin);
    const p=exits.includes(key)?pull(key):key==='brief'?plan('turn',true):plan(key);
    await run(dir,p,b);
  }
}
