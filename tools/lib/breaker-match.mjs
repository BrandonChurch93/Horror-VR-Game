// Compare two completed reports and the actual keyboard visits behind them.
// node tools/lib/breaker-match.mjs WORKSPACE NEW_RECEIPT [read]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {sha,digest} from './locker-night.mjs';
import {verify} from './breaker-read.mjs';
import {rung,outage} from './comfort-release.mjs';
const [w,dest,mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(w&&dest&&!extra.length&&(!mode||mode==='read'));
const kinds=['timer','outage','idle'],keys=['Timer','Press','Idle'];
async function side(prefix,release,game){
  const dir=s=>join(w,prefix+s+'335');
  const rules=dir('Walk')+'.json',report=dir('Read')+'.json';
  const dirs=keys.map(dir),raw=read(report);
  const result=await verify(join(w,game),rules,...dirs,true);
  eq(sha(raw),sha(JSON.stringify(result)+'\n'));
  eq([result.game,result.tree,result.js,result.controls.length,result.rules.controls.length],
    [release.game,release.tree,release.js,42,13]);
  const records=dirs.map(d=>JSON.parse(gunzipSync(read(join(d,'record.json.gz')))));
  const {game:g,tree,js,...mechanics}=JSON.parse(read(rules));
  eq([g,tree,js],[release.game,release.tree,release.js]);
  return {records,mechanics,result,receipt:{game:g,tree,js,report:sha(raw),rules:sha(read(rules)),
    dirs,visits:kinds.map(k=>result.visits[k].record)}};
}
const a=await side('old',rung,'trial334'),b=await side('new',outage,'trial335');
eq(a.mechanics,b.mechanics);
eq([a.result.outageNotice,b.result.outageNotice],['missing','present']);
const wait=x=>{const {samples,firstNotice,withoutNotice,seconds,coolUntil}=x.result.visits.idle.time.wait;
  return [samples,firstNotice,withoutNotice,seconds,coolUntil];};
eq([wait(a),wait(b)],[[34,35,32,8,80],[34,27,0,0,80]]);
const report={old:a.receipt,now:b.receipt,mechanics:digest(a.mechanics),wait:[wait(a),wait(b)],pairs:[]};
const normal=(v,base)=>({...v,steps:v.steps-base});
for(const [i,k] of kinds.entries()){
  const x=a.records[i],y=b.records[i],A=a.result.visits[k],B=b.result.visits[k];
  eq([A.walk,A.time.events,A.time.actions,A.version],[B.walk,B.time.events,B.time.actions,B.version]);
  eq([A.pkg.requests,B.pkg.requests,A.pkg.missing,B.pkg.missing],[120,120,null,null]);
  // Enter-up's pointer-lock bit is a startup race checked separately by
  // journey. No change to the actual walk events, their order or timing.
  const keys=r=>r.trace.keys.map((v,j)=>({...normal(v,r.base),locked:j===1?null:v.locked}));
  eq(keys(x),keys(y));eq(x.trace.beats.length,y.trace.beats.length);
  const oldText='E: light off',newText='Power out · E: switch off';
  const corrected=[],callbacks=[],photos=[],openingProjections=[];
  for(const [j,beat] of x.trace.beats.entries()){
    const prev=x.trace.beats[j-1],expect=prev?.latch&&prev.dark;
    const before=normal(beat,x.base),after=normal(y.trace.beats[j],y.base);
    if(expect){eq(before.prompt,oldText);before.prompt=newText;callbacks.push(beat.t);}
    eq(after,before,k+' callback at '+beat.t);
  }
  for(const [j,f] of x.frames.entries()){
    const h=y.frames[j],u=f.a,v=h.a;
    eq([f.name,u.rule],[h.name,v.rule]);
    const change=u.point?.latch&&u.dark;
    const state=s=>{const {ms,clock,dom,prompt,point,...rest}=s;
      // Before the first game step the camera still has the title sway.
      // Retain both projections. Match the actual switch, and compare
      // projections as well from the first drawn night pose onwards.
      if(j===0){
        eq([f.name,s.rule,point,!!f.jpg,!!h.jpg],['start',0,null,false,false]);
        const {projected,...band}=s.band;
        assert(projected.length===3&&projected.every(Number.isFinite));
        openingProjections.push(projected);rest.band=band;
      }
      return {...rest,point:point&&{...point,prompt:null}};};
    eq(state(u),state(v),k+' at '+f.name);
    if(change){
      eq([u.prompt,v.prompt,u.dom[0].text,v.dom[0].text],[oldText,newText,oldText,newText]);
      corrected.push(v.time);
    }else eq([u.prompt,u.dom],[v.prompt,v.dom]);
    if(!f.jpg)continue;
    const changed=f.original!==h.original,band=f.band?.rgb===h.band?.rgb;
    const ink=f.words?.rgb!==h.words?.rgb;
    assert(band,'the marker changed at '+h.name);
    eq([changed,ink],[!!change,!!change],'unexpected frame or text change at '+h.name);
    photos.push({name:h.name,t:v.time,changed,ink,band,old:f.jpg.hash,now:h.jpg.hash});
  }
  eq(corrected,i===0?[]:i===1?[27]:Array.from({length:32},(_,j)=>27+j*.25));
  eq(callbacks,corrected.map(t=>t+.25));
  report.pairs.push({k,walk:B.walk,keys:digest(keys(y)),events:B.time.events,openingProjections,corrected,callbacks,photos});
  console.log(k,'matched',B.walk.callbacks,'updates,',corrected.length,'new visible explanations,',
    photos.filter(f=>!f.changed).length,'of',photos.length,'whole frames byte-identical,',
    photos.filter(f=>!f.band).length,'band crop differences');
}
const bytes=Buffer.from(JSON.stringify(report,null,2)+'\n');
if(mode)assert(read(dest).equals(bytes));else writeFileSync(dest,bytes,{flag:'wx'});
console.log('Pair SHA-256',sha(bytes));
