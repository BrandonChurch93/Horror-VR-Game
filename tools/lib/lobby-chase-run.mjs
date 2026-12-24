// R649. Use the installed R648 bytes, not a preview or an older game.
// Run under the single machine slot, from the repository root.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {media} from './static-night-package.mjs';
import {game,delivery} from './rail-focus-id.mjs';
import {compare} from './valve-glance-stage.mjs';
import {driver} from './valve-glance-live.mjs';
import {plans,schedule} from './lobby-chase-live.mjs';
import {space} from './van-xr-live.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const w='out/work',prev=join(w,'focus495-stage');
export const manifest='b36bb6d6eca7c945205cadff90915903fe0d8069ccf34c9d28c45524777b3fb9';
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export function packageOf(base=prev){
  const raw=read(join(base,'site.json'));
  if(base===prev)eq(sha(raw),'1f678b2be3adad1eedcddca439770354b9e451e5af633deb322d2cc971547c47');
  const {summary,rows}=JSON.parse(raw).game;
  eq([summary.game,summary.tree,summary.manifest,hash(rows),summary.files,rows.length],
    [game,delivery.expectedTree,manifest,manifest,135,135]);
  eq(summary,JSON.parse(read(join(w,'trial495.package'))));
  const files=new Map(),iwer=read(join(base,'iwer.js'));
  eq(sha(iwer),driver);
  for(const [name,len,h,type] of rows){
    assert(!files.has(name)&&!name.startsWith('/')&&!name.includes('..')&&/^[\w./-]+$/.test(name));
    const b=read(join(base,'site',name));eq([b.length,sha(b),media(name)],[len,h,type],name);
    files.set(name,{b,hash:h,type});
  }
  eq([files.get(summary.asset).hash,files.get('index.html').hash],[summary.js,summary.html]);
  return {files,iwer,summary,rows,site:{asset:summary.asset,clean(){}}};
}
function stage(){
  const {rows,summary}=packageOf(),spec=plans(),dest=join(w,'hunt496-stage');
  space(2*1024*1024);fs.mkdirSync(dest);
  // Only immutable, already verified files. No prior/alternate install,
  // pages from the workspace, repository, private paths or credentials.
  for(const k of ['iwer.js',...rows.map(([key])=>'site/'+key)]){
    const to=join(dest,k);fs.mkdirSync(dirname(to),{recursive:true});
    eq(fs.realpathSync(dirname(to)),resolve(dirname(to)));
    fs.linkSync(join(prev,k),to);
  }
  function write(k,data){
    const buffer=Buffer.from(JSON.stringify(data)+'\n'),key=join(dest,k);
    space(buffer.length);fs.writeFileSync(key,buffer,{flag:'wx'});eq(read(key),buffer);
    return sha(buffer);
  }
  const a=write('site.json',{game:{summary,rows}}),b=write('tests.json',spec);
  eq(packageOf(dest).summary,summary);
  console.log('Staged',game,manifest,Object.keys(spec.cases).length,'visits');
  console.log('Stage seals',a,b);
}
const smoke=['probe','control','straight:2634:2641:2663:2726:2756:2760:2761',
  'look:2666:2684:2696:2711:2726:2741:2756:2760:2761','reach',
  'quiet:3304:3381:3453:3454:3761:4117:4267:4282:4283:4291:4365:4366:4413:4518'];
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dest,...only]=process.argv.slice(2);
  if(op==='stage'){eq(dest,undefined);stage();}
  else{
    eq(op,'software');assert(/^hunt496-[a-zA-Z]+$/.test(dest));
    await compare(prev,join(w,dest),only.length?only:smoke,packageOf,schedule);
  }
}
