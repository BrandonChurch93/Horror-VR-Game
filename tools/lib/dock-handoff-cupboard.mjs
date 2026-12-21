// R441: keep the original twelve H8 controller departures, separate from
// the van visits. No browser or cupboard operation; stop outside H8.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const eq=assert.deepEqual,hash=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const args=process.argv.slice(2),before=args[0]==='--before';
eq(args,before?['--before']:[]);
const report=JSON.parse(execFileSync(process.execPath,['tools/lib/xr-release-read.mjs','--exit']));
const {rows}=report,whole=hash(report);
if(before)eq(whole,'c406b745ea6603a2d5b2005d0c750ebcd683b546023114a34c4c441d4a623272');
eq(rows.map(r=>r.targeted),[null,35.25,33.25,null,null,33.25,null,35.75,35.75,null,null,35.75]);
eq(rows.map(r=>r.caught),[null,37,37,null,null,35.5,null,39,37.25,null,null,37.5]);
let promoted=0,patrol=0,none=0;
const alert=([,e])=>e==='sting'||e==='hunt starts';
for(const row of rows){
  const {targeted:t,release,signals,switches,time,pace,caught}=row;
  const on=t!==null&&(!before||!release),warnings=signals.filter(alert);
  eq(warnings,on?[[t,'sting'],[t,'hunt starts']]:[]);
  eq([row.chases,switches.length,row.fastHeart],[+(t!==null),+(t!==null),t]);
  if(t===null){none++;continue;}
  const [s]=switches;
  eq([s.hunting,s.sting,s.fast,s.t,s.chaseCount],[on,on,true,t,1]);
  console.log(JSON.stringify({time,release,pace,from:s.from,warnings,t,caught}));
  if(!release){patrol++;eq(s.from,'patrol');continue;}
  promoted++;
  eq([s.from,s.started,s.stingUntil],[time===33?'hunt':'search',32.75,-1]);
  // Only these four reports fold the new signals into both opaque hashes.
  // Keep path, original inputs, timing, music, target and all other fields.
  for(const key of ['evidence','atDoor']){
    assert.match(row[key],/^[a-f0-9]{64}$/);
    delete row[key];
  }
  s.hunting=s.sting=false;
  row.signals=signals.filter(e=>!alert(e));
}
eq([promoted,patrol,none],[4,2,6]);
eq(hash(report),'ce5dbc56976ed4e4bcf5e46c09e850a67a388fca8a03f3d7411b013f96aadee1');
console.log(JSON.stringify({paths:rows.length,promoted,patrol,none,before,whole,comparable:hash(report)}));
