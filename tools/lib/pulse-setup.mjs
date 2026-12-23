// Target the R639 stereo experiment at a second owner build without changing
// any route, hand fixture, eye observer, GL checks, browser or image encoder.
// Materialise checked copies OUTSIDE the project sources. No job submission.
import fs from 'node:fs';
import {resolve,dirname} from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const root='out/work/',enc='utf8',eq=assert.deepStrictEqual;
const sha=b=>createHash('sha256').update(b).digest('hex');
const files=[
 ['tools/lib/repair-line-stage.mjs','977c75c27da3538ea4be9c5c4df3fd8e456cc08ebba854d0b6c81214f76232c2','pulse-stage.mjs'],
 ['tools/lib/repair-line-cloud.mjs','2e3c144a60ecf2a6c09f8f7c7c252725bab9e09eb8aec7b835ddd1bf60bc149e','pulse-cloud.mjs'],
 ['tools/cloud/repair_line_probe.py','ee80ca601bf6e30602531cec69924fef245a028f11c5e26ec8a15d022b988536','pulse_probe.py'],
 ['tools/cloud/repair_line_result.py','cb234d67eaf65f199e4fdb2826e9c32cfba3ef17e0b08dcf5349eaaa738c949e','pulse_result.py']
];
const [op,...rest]=process.argv.slice(2);
eq(rest,[]);assert(['prepare','check'].includes(op));
eq(fs.realpathSync(root),resolve(root));
for(const [input,digest,base] of files){
 const orig=fs.readFileSync(input,enc);eq(sha(orig),digest);
 const text=orig.replaceAll('R639','R640').replaceAll('horror-vr-repair-line','horror-vr-line-size')
   .replaceAll('horror-vr-line-486','horror-vr-line-487').replaceAll('line486-','line487-')
   .replaceAll("from './","from '../../tools/lib/")
   .replaceAll('../../tools/lib/repair-line-stage.mjs','./pulse-stage.mjs')
   .replaceAll('repair-line-id.mjs','pulse-id.mjs').replaceAll('repair-line-build.mjs','pulse-build.mjs');
 assert(orig!==text&&!text.includes('486-')&&!text.includes('line-486'));
 if(input.endsWith('probe.py')){
   for(const x of ['allow_pickle=False','max_containers=1','gpu="T4"','timeout=600','.spawn(','first_check(','volume.commit()','NVIDIA'])assert(text.includes(x));
 }
 const path=root+base;
 if(op==='prepare')fs.writeFileSync(path,text,{flag:'wx',flush:true});
 eq(fs.realpathSync(path),resolve(path));eq(fs.statSync(path).nlink,1);
 eq(fs.readFileSync(path,enc),text);console.log('Derived',sha(text),path);
}
