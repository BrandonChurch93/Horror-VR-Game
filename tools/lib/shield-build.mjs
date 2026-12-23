// R636: check the four-file delivery and every other runtime asset, then
// repeat the title-start routes on the exact candidate without a dist tree.
// node tools/lib/shield-build.mjs package ROOT GAME compare OLD_ROOT
// node tools/lib/shield-build.mjs record ROOT PIN knock out/work/NEW
// node tools/lib/shield-build.mjs desktop ROOT PIN knock out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {receipt} from './service-build.mjs';
import {compileDelivery} from './between-build.mjs';
import {compile as earlier,unchanged} from './tent-lower-build.mjs';
import {model as glove,blobs as gauntlet} from './gauntlet-build.mjs';
import {stock,runXR} from './shield-live.mjs';
import {recordDesk} from './shield-desktop.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const records='6318bd15d51f068a84cd1ce038a33d1cd3911dfc';
export const paths=['data/props.json','pipeline/blender/loose.py','public/props/shield.glb','src/game/things.js'];
export const owner='370215425f9fbcef0213aff11104e0decefbf8f8';
export const game='6a0ad0c927c1725b3c53740dfbc6bdd35db3e224';
export const tree='87f8f95f47a29ac8f87049c7e9503471b03467dc';
export const blobs=['36862dd8e5ef1dc6fea7e89d6f9ea280a042857d','41f96c78539d020b5a11f1b1fce58455f1136363',
  '4c5d49e520b92ff0d819b82527c0a84f8f09cf08','ac7d662b6223829884c6b4bb3bd51e9232740f65'];
export const model='4b25297a055b82fd100805f0f6fb330daf15c35773854570564a53308a865e67';
export const trial={"game":"6a0ad0c927c1725b3c53740dfbc6bdd35db3e224","tree":"87f8f95f47a29ac8f87049c7e9503471b03467dc","asset":"assets/index-DO7y2ANJ.js","js":"bc74fcbf5277bbd2ac5715db67437c26332da6be796fbeba1476f56a0e6613fb","html":"11119353a9b20adcf18eeed142d6dee839638ee7867bb3263c4d07e9f23060cd","files":134,"manifest":"616ad9f76bb15e29f804f71509da652981449523e778e6286c487aeeb061701b"};
export async function compile(root,id){
  if(id===stock.game){
    const b=await earlier(root,id);eq(b.summary,stock);return b;
  }
  eq(id,game);
  const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
  eq(git('show','-s','--format=%P',records),stock.game);
  eq(git('diff','--name-only',stock.game,records,'--','src','public','config','data','pipeline',
    'index.html','package.json','package-lock.json','vite.config.js'),'');
  for(const rev of [records,owner,id]){
    const msg=git('show','-s','--format=%B',rev).split('\n');
    const last='Co-authored-by: Perplexity <noreply@perplexity.ai>';
    eq([msg.at(-1),msg.filter(s=>s===last).length],[last,1]);
  }
  const b=await compileDelivery(root,id,{records,owner,paths,blobs,existingGlove:gauntlet[2]});
  const f=b.files.get('props/gauntlet.glb'),s=b.files.get('props/shield.glb');
  eq([f.hash,f.b.length,s.hash,b.summary.tree],[glove,116004,model,tree]);
  const props=JSON.parse(read(root+'/data/props.json'));
  eq([props.shield.sha256,props.shield.bytes,props.shield.place.map(p=>p.code)],[model,s.b.length,['N17']]);
  return b;
}
export function compare(a,b){
  eq([a.summary,b.summary.game,a.files.size,b.files.size],[stock,game,133,134]);
  const rest=x=>receipt(x).rows.filter(([p])=>p!==x.summary.asset&&p!=='index.html'&&p!=='props/shield.glb');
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
    const pin=JSON.parse(read(id)),b=await compile(root,pin.game);
    eq(b.summary,pin);
    if(op==='record')await runXR(dir,key,b,pin);
    else {eq(op,'desktop');await recordDesk(dir,key,b);}
  }
}
