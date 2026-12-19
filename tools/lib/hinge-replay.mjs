// Lead 954. Replay the actual controller stream against a named release.
// Use the old route only for inputs and expected timing, never to place
// the edge or to infer where the new release's mesh must have landed.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {sha,digest} from './locker-night.mjs';
import {outage,pins} from './comfort-release.mjs';
import {loadNight,distance,near} from './xr-shelter-stick.mjs';
import {visit} from './xr-shelter-trials.mjs';
import {audit} from './xr-shelter-check.mjs';
import {checkInputs} from './xr-shelter-inputs.mjs';

const eq=assert.deepEqual;
const historical=['088ecae78fbdec3491bea14e6c7c52083f1ae63d1fc3638cd37dce6b2600ecee',
  '91c188a78590bb367ed2bdc0d8dec8298c7ab7b0aba97badb4d1b06831e2970a'];
const mm=x=>+(x*1000).toFixed(5);
const point=(a,b,d)=>a.map((x,i)=>x+b[i]*d);
const same=(a,b)=>near(distance(a,b),0);

// Only the new outside descriptor stores these two additional values.
// Validate both against the historical rest and width before comparing
// the earlier schema. Do not change any runtime descriptor or gesture.
export function legacyOffer(q,settings,corrected){
  const {pivot,wide,...edge}=q.edge;
  const hinge=corrected&&edge.kind==='shut';
  eq([Object.hasOwn(q.edge,'pivot'),Object.hasOwn(q.edge,'wide')],[hinge,hinge]);
  if(hinge){
    eq(wide,2*settings.aside);
    const [x,,z]=edge.rest,[a,b]=edge.left2;
    same(pivot,[x-wide*a,z-wide*b]);
    same(edge.mid,[pivot[0]+wide*a/2,edge.rest[1],pivot[1]+wide*b/2]);
  }
  return {...q,edge};
}

// Reconstruct the fixed pivot and two ends from panel transforms. A test
// double which merely makes the two state strings agree must fail.
export function geometry(edge,bar,settings,arcTarget){
  const {d,panel,logic,at}=bar,{rest,left2,way}=edge;
  const span=2*settings.aside,side=[left2[0],0,left2[1]],pivot=point(rest,side,-span);
  const radial=Math.sqrt(span**2-d**2),angle=panel.turn*Math.PI/180;
  const across=[Math.cos(angle),0,-Math.sin(angle)];
  const predicted=point(point(pivot,side,radial),way,d);
  near(panel.wide,span);same(pivot,point(panel.at,across,-span/2));
  same(at,point(panel.at,across,span/2));same(at,predicted);
  same(logic,arcTarget?predicted:point(rest,way,d));
  near(distance(logic,at),arcTarget?0:span-radial);
  return mm(distance(logic,at));
}

export function replay(lab,matrix,packet){
  const raw=read(matrix),packed=read(packet);
  eq([sha(raw),sha(packed)],historical);
  const data=JSON.parse(raw),base=checkInputs(data,packed);
  const original=JSON.parse(gunzipSync(packed,{maxOutputLength:32*1024*1024}));
  const {settings}=original,{way}=lab.api.XR;
  eq([way.aside,way.bar,way.grip,way.hold,way.back],[settings.aside,settings.bar,.14,.3,.4]);
  const corrected=lab.identity.game!==outage.game;
  const {rows,controls}=data,queries=[...rows,...controls],samples=[],seen=new Set();
  let trial=null,reference=null,other=0;
  const offsets=[],hands={left:0,right:0};
  try{
    for(const [i,q] of queries.entries()){
      const bars=[];lab.onBar=b=>bars.push(b);
      const got=visit(lab,q),old=original.bars[i];
      const offer=legacyOffer(got.row.offer,settings,corrected);
      eq(digest({...got.row,offer}),digest(q),'body path, use, eligibility, clock or result changed: '+i);
      eq(digest(got.commands),digest(original.commands[i]),'controller replay changed: '+i);
      eq(bars.length,old.length);
      const curve=[];
      for(const [j,b] of bars.entries()){
        const a=old[j];
        if(q.kind==='shut'&&b.mode==='in'){
          eq([b.label,b.step,b.d,b.size,b.hand],[a.label,a.step,a.d,a.size,a.hand]);
          same(b.at,a.at);same(b.panel.at,a.panel.at);
          // atan2(+0, -x) and atan2(-0, -x) name the same half turn.
          // Match that one equivalent pair without relaxing any other
          // rotation, either endpoint or the independent arc check.
          const A=a.panel.turn,B=b.panel.turn;
          if(Math.abs(B-A)===360)eq([Math.abs(A),Math.abs(B)],[180,180]);
          else near(B,A);
          const gap=geometry(q.offer.edge,b,settings,corrected);
          if(!q.control){
            curve.push([mm(b.d),gap]);
            if(b.label==='in-short-by-mm'){trial=b;reference=q.offer.edge;}
          }
        }else{
          eq(digest(b),digest(a));same(b.at,b.logic);other++;
        }
      }
      if(curve.length){
        if(!offsets.length)offsets.push(...curve);else eq(offsets,curve);
        hands[q.hand]++;seen.add(q.code);
      }
      samples.push(bars);
    }
  }finally{delete lab.onBar;}
  // audit() also verifies rejected squeezes, absent covers, every exit
  // and all R425 walks. It checks the recorded rows after exact replay.
  const outcome=audit(lab,{...data,identity:lab.identity});
  eq([seen.size,base.hinges,hands,offsets.map(p=>p[0])],[12,72,{left:36,right:36},[0,40,80,120,160,199,200]]);
  eq([outcome.open,outcome.exits,outcome.refused,outcome.absent,outcome.falseEntries],[128,128,56,10,38]);
  for(const key of ['at','logic','turn']){
    const fake=structuredClone(trial);
    if(key==='turn')fake.panel.turn+=1;
    else fake[key][0]+=.005;
    assert.throws(()=>geometry(reference,fake,settings,corrected),assert.AssertionError);
  }
  const measurements={identity:lab.identity,historical,inputs:base.streams,readings:digest(samples),
    sampleCount:samples.flat().length,other,ids:[...seen],hands,offsets,guards:['bar','target','angle'],outcome};
  if(!corrected)eq(measurements.readings,base.geometry);
  return measurements;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,id,walk,matrix,packet,mode,dest,...args]=process.argv.slice(2);
  assert(['--save','--read'].includes(mode)&&args.length<=1&&(!args.length||args[0]==='--strict'));
  const lab=await loadNight(dir,walk,pins(id));
  try{
    const report=replay(lab,matrix,packet);
    if(mode==='--save')writeFileSync(dest,JSON.stringify(report)+'\n',{flag:'wx'});
    eq(report,JSON.parse(read(dest)));
    console.log('MEASURED',id,digest(report),JSON.stringify(report));
    if(args.length&&report.offsets.some(([,gap])=>gap>0)){
      console.error('R462: outside bar and contact target disagree.');process.exitCode=2;
    }
  }finally{await lab.close();}
}
