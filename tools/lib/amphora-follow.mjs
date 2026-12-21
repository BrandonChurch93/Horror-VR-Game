// R515: run the pinned R89 check without changing out/follow.json.
// node tools/lib/amphora-follow.mjs game|return
// The paths and result destination are the only changes to the driver.
// It inherits no overrides. The game and candidate use the same driver.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync,existsSync} from 'node:fs';
import {install,checked,asModule,sha} from './amphora-variant.mjs';
const eq=assert.deepEqual,[id,...extra]=process.argv.slice(2);
assert(['game','return'].includes(id));eq(extra,[]);
const original='tools/follow.mjs',entry=pathToFileURL(original);
const saved=()=>existsSync('out/follow.json')?sha(readFileSync('out/follow.json')):null;
const before=saved();
const full=checked(original,'6af5c761cd7fb86250a9c5a0990cb4c15e704d5827f408b65b2dab36098e20eb').toString();
checked('src/game/session.js','a59f0b579615292a287e9ffda1d947e9fa75caf914fedc3b8f306c3338c8d0b6');
const remove=full.slice(full.indexOf('fs.mkdirSync('),full.lastIndexOf('console.log('));
eq(remove.split('\n').length,3);
const declaration=remove.split("fs.writeFileSync(path.join(ROOT, 'out/follow.json'), ")[1];
assert(declaration.startsWith('JSON.stringify(')&&declaration.endsWith(');\n'));
let imports=0;
const source=full.replace('import.meta.url',JSON.stringify(entry.href))
  .replace(/await import\('([.][^']+)'\)/g,(_,path)=>{
    imports++;return 'await import('+JSON.stringify(new URL(path,entry).href)+')';
  })
  .replace(remove,'export const result='+declaration.slice(0,-3)+';\n')
  .replace('(out/follow.json)','(in memory)')
  .replace('process.exit(bad === 0 ? 0 : 1);','export const errors=bad;');
eq(imports,6);
assert(!/fs\.(write|mkdir)|process\.exit|import\.meta/.test(source));
install(id,false);
const {createSim}=await import('../../src/sim/night.js');
eq(createSim.toString().includes('R515, a candidate'),id==='return');
const {result,errors}=await import(asModule(source)),parsed=JSON.parse(result);
eq([parsed.nights,parsed.firstSeed,parsed.skill,parsed.rows.length],[40,1,'average',3]);
eq(errors,parsed.rows.reduce((n,row)=>n+row.drawnOverMost+row.movedLit,0));
eq(saved(),before);
console.log('Result',JSON.stringify({id,original:sha(full),report:sha(result),prior:before,errors,...parsed}));
eq(errors,0);
