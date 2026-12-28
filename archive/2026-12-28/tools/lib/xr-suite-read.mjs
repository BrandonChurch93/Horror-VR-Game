// R492. Reconcile completed owner visits. A list of passes alone cannot
// distinguish a stale report, a failed process, or a second set of inputs.
// node tools/lib/xr-suite-read.mjs out/work/trial384 out/work [1|2|3]
// Supply a number to examine one closed visit WITHOUT a suite verdict.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,statSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {candidate,revision,ownerTest,sha} from './xr-split-evidence.mjs';
import {inspect as releases} from './xr-landing-read.mjs';
import {inspect as catches,stills} from './xr-impact-read.mjs';
import {inspect as laps} from './xr-pace-read.mjs';

// 384second hit the local disk guard, kept four pictures but no report.
// Its partial transcript is never a substitute for the new visit.
const eq=assert.deepEqual,tags=[null,'384first','384secondAgain','384third'];
const cfg=JSON.parse(read('archive/2026-12-28/showcase.json')),cap=cfg.limits.jobOverrunFactor;
const counts=[73,8,4];
// This is the December 2026 R492 archive, not an arbitrary run of xrtest.
// The owner logged month/day and Mountain time without a year.
const year=2026;
const assignedShots=[29,4,2];
const exact=p=>{eq(realpathSync(p),resolve(p));assert(statSync(p).isFile());return read(p);};
const rows=s=>s.split('\n');
function unique(lines,pattern){
  const found=lines.filter(s=>pattern.test(s));
  assert.equal(found.length,1,pattern.toString());return found[0];
}
// Rebuild the emitted rows from the report. Distinguish passing transit
// rows from owned checks. Include notes, measurements and step deltas.
function line(c,transit){
  assert.equal(c.pass,true);assert(c.check.length>0);
  for(const n of [c.pictures,c.steps])assert(Number.isSafeInteger(n));
  const suffix='  ['+c.pictures+' pictures, '+c.steps+' steps]';
  if(transit)return 'ON THE WAY  '+c.check+': passed; a line of part '+c.part+
    ', counted there and not here'+suffix;
  assert.equal(c.judged,true);
  const s=typeof c.measured==='string'?c.measured:JSON.stringify(c.measured);
  assert(s&&s.length);
  return 'PASS  '+c.check+': '+s+(c.note?'  ('+c.note+')':'')+suffix;
}

export function closed(r,log,jobs,report){
  const {part:p,of,onTheWay}=r.part,tag=tags[p],n=counts[p-1];
  assert.equal(log.at(-1),'\n');assert(tag);
  eq(sha(JSON.stringify(r,null,2)+'\n'),report);
  eq([of,r.part.lines,r.passed,r.failed,r.notJudged,r.pass,r.verdict],[3,n,n,0,0,true,'PASS']);
  eq([r.part.linesOfAllParts,r.part.linesOfTheWholeCheck],[85,84]);
  eq(r.pictures.length,assignedShots[p-1]);
  eq([r.checks.length,new Set(r.checks.map(c=>c.check)).size],[n,n]);
  eq([r.commit,r.seed,r.window.width,r.window.height,r.emulator,r.three],
    [revision.slice(0,7),1,640,320,'iwer 2.9.2, Meta Quest 3','187']);
  const text=rows(log.slice(0,-1)),ledger=rows(jobs);
  const start=unique(ledger,new RegExp(' MT: lead pid [0-9]+; '+tag+' '));
  const finish=unique(ledger,new RegExp(' MT: '+tag+' '));
  eq([text[0],text.at(-1)],[start,finish]);
  const parts=start.match(/^(.*) MT: lead pid ([1-9]\d*); (.*); estimate (\d+) min; disk (\d+) KiB free$/);
  assert(parts);eq(finish.slice(finish.indexOf(' MT: ')+5),parts[3]+' exit 0');
  assert(+parts[5]>2117632);
  const where=ledger.indexOf(start);eq(ledger[where+1],finish);
  const duration=text.at(-2).match(/^Awake (\d+)s\. Lowest sampled free: (\d+) KiB\.$/);
  assert(duration&&+duration[1]>0&&+duration[1]<+parts[4]*60*cap&&+duration[2]>2101248);
  const begin=unique(text,/^BEGIN one unmodified VR part: /);
  eq(begin,'BEGIN one unmodified VR part: '+p+', '+revision+', '+ownerTest);
  eq(unique(text,/^XRTEST /),'XRTEST PASS  part '+p+' of 3');
  eq(unique(text,/^OWNER EXIT /),'OWNER EXIT 0');
  const count=onTheWay.length,singular=count===1;
  const action=singular?'line of another part was':'lines of another part were';
  const said=n+' of '+n+' checks passed, 0 failed, 0 not judged  (part '+p+' of 3, '+r.part.what+
    ': '+n+" of the check's lines are this part's; "+count+' '+action+' run on the way, passed, and '+
    (singular?'is':'are')+' counted there. The 3 parts say 85 lines where the whole check says 84: "no page error" is said by part 1 and by part 2)';
  eq(text.at(-7),said);
  eq(text.at(-6),'XRTEST PASS  part '+p+' of 3');
  eq(text.at(-5),'OWNER EXIT 0');
  eq(text.at(-4),report+'  '+resolve('out/work/trial384/out/work/xrtest-part-'+p+'-of-3.json'));
  eq(text.at(-3),'One report only: '+p+' '+n+' 0 0 PASS '+r.pictures.length);
  const split=text.indexOf(begin);
  const sig=/^(?:PASS|FAIL|NOT JUDGED|ON THE WAY)  /;
  eq(text.filter(s=>sig.test(s)).length,n+onTheWay.length);
  const body='\n'+text.slice(split+1,-6).join('\n')+'\n';
  let last=-1;
  for(const [list,transit] of [[onTheWay,true],[r.checks,false]]){
    for(const item of list){
      const row='\n'+line(item,transit)+'\n';
      const offset=body.indexOf(row);
      assert(offset>last&&body.lastIndexOf(row)===offset,'different or missing observation: '+item.check);
      last=offset;
    }
  }
  const date=Date.parse(r.when);assert(Number.isFinite(date));
  eq(r.when,new Date(date).toISOString());
  eq(new Date(date).getUTCFullYear(),year);
  // The original launcher logged the local month and day with no year.
  // Compare the session stamp with its own launch and exit, not just
  // against two other chronologically ordered reports.
  const local=new Intl.DateTimeFormat('en-US',{timeZone:cfg.status.timezone,month:'short',
    day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
  const stamped=local.format(date).replace(',','').replaceAll('\u202f',' ');
  const sortTime=s=>{
    const m=s.match(/^(\w{3}) (\d{1,2}) (\d\d):(\d\d):(\d\d) ([AP]M)$/);
    assert(m);assert(+m[3]>=1&&+m[3]<=12);
    return Date.parse(m[1]+' '+m[2]+' '+year+' '+m[3]+':'+m[4]+':'+m[5]+' '+m[6]+' GMT');
  };
  const end=finish.split(' MT: ')[0],at=sortTime(stamped);
  assert(at>=sortTime(parts[1])&&at<=sortTime(end),'stamp outside the original run');
  const page=r.checks.filter(c=>c.check==='no page error');
  eq(page.length,Number(p!==3));
  if(page.length){
    assert(Array.isArray(r.warnings));
    const seen=new Map();
    for(const w of r.warnings){
      assert(typeof w.text==='string'&&Number.isInteger(w.step)&&typeof w.presenting==='boolean');
      if(!seen.has(w.text))seen.set(w.text,[]);
      seen.get(w.text).push(w.step+(w.presenting?' in VR':' flat'));
    }
    const details=Array.from(seen,([kind,steps])=>
      '"'+kind+'" '+steps.length+' times (at step '+steps.join(', ')+')').join('; ');
    eq(page[0].measured,'0 errors; '+r.warnings.length+' warnings'+(details?': '+details:''));
    eq(page[0].note,'a warning does not fail the check; where each came from is in out/work/xrtest-part-'+p+'-of-3.json');
  }
  for(const s of r.pictures)assert((typeof s==='string'?s:s.file).startsWith('out/work/'+tag+'/eye-'));
  return {tag,p,report,log:sha(log),start:parts[1],end,pid:+parts[2],
    estimateMin:+parts[4],awake:+duration[1],freeKiB:+duration[2],index:where,when:r.when,
    checked:n,transit:onTheWay.length,shots:r.pictures.length,warnings:r.warnings?.length??null};
}

export function total(visits){
  eq(visits.map(v=>[v.p,v.checked]),[[1,73],[2,8],[3,4]]);
  for(const key of ['report','log','tag'])eq(new Set(visits.map(v=>v[key])).size,3);
  for(let i=1;i<3;i++){
    assert(visits[i].index>visits[i-1].index+1);
    assert(Date.parse(visits[i].when)>Date.parse(visits[i-1].when));
  }
  const passed=visits.reduce((a,v)=>a+v.checked,0);
  return {passed,distinct:passed-1,requiredTwice:'no page error',
    transit:visits.reduce((a,v)=>a+v.transit,0),shots:visits.reduce((a,v)=>a+v.shots,0)};
}

export async function verify(root,logs,single){
  const parts=single===undefined?[1,2,3]:[Number(single)];
  assert(parts.every(v=>[1,2,3].includes(v)));
  const c=candidate(root),{runs,result,pictures}=c.reports(...parts);
  const jobs=exact(join(logs,'jobs384.log')).toString();
  const visits=runs.map((r,k)=>{
    const p=parts[k],path=join(logs,'checks384-'+tags[p].slice(3)+'.out');
    const v=closed(r,exact(path).toString(),jobs,result.readings[k].sha256);
    const {reading:a}=c.prefix(p,path);
    const {bytes,sha256,scope,...same}=a,{verdict,sha256:h,...again}=result.readings[k];
    eq(bytes,statSync(path).size);eq(sha256,v.log);
    eq([same,verdict],[again,'PASS']);
    eq(v.shots,pictures.filter(t=>t.part===p).length);
    return v;
  });
  const summary={identity:c.identity,settings:result.settings,visits};
  if(single!==undefined)return {...summary,scope:'One complete visit only; no combined verdict.'};
  eq(result.missing,[]);const totals=total(visits);
  eq([totals.passed,totals.distinct],[result.countedAcrossParts,result.distinctLines]);
  const names=runs.flatMap(r=>r.checks.map(c=>c.check));
  eq([names.length,new Set(names).size],[totals.passed,totals.distinct]);
  eq(names.filter((k,i)=>names.indexOf(k)!==i),[totals.requiredTwice]);
  const landed=releases(runs[0]),f=catches(runs[1]),p=await laps(c);
  const normal=await stills(c.root,pictures.filter(q=>q.part===2));
  eq(landed.map(r=>r.code),['N3','N7','N12']);
  eq(normal.length,4);eq(p.boards.length,2);
  return {...summary,...totals,
    landings:landed.map(r=>[r.code,r.computedFirstContact,r.firstObservedFloor,r.confirmed]),
    catches:f.results.map(r=>[r.who,r.firstStep,r.lastStep,r.shotAt]),fixture:f.control.checks,
    board:p.normal,verdict:'PASS',
    scope:'All three visits in emulation. No finding about physical Quest performance or human recognition.'};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [root,logs,single,...rest]=process.argv.slice(2);eq(rest,[]);
  console.log(JSON.stringify(await verify(root,logs,single)));
}
