// R478. The 190 groups of ordinary input from QA 1, NOT a saved night.
// node tools/lib/last-beam-plan.mjs BUILT_GAME [PREPARED_INPUTS_GZ]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {digest,sha} from './locker-night.mjs';
import {introGame} from './comfort-release.mjs';
import {museum} from './shelter-route.mjs';
import {visit} from './sunrise-route.mjs';

const eq=assert.deepEqual;
export const seed=32,hz=60,period=15,first=34005,speed=719;
export const query={mode:'bot',tier:'desktop',seed,bot:'keyboard',speed,sound:0};
const tap=[['keydown','KeyF'],['keyup','KeyF']];
const expected=[
  '1b9dba2e9e21953e513d515a83cefc170c6cafcb450cbc022eed0a2d96ffc72b',
  '8114629945c2bebdc5c45cac8fcd4cbf3241eb178b8751b7105c2ea106f7433e'
];
export function schedules(prepared){
  const base=JSON.parse(readFileSync(new URL('./last-beam-inputs.json',import.meta.url)));
  eq(digest(base),'fa72935d0e7f3a677bc0d10b70028762ceeff96a7820309e25c5c08b3af2d02c');
  const tapes=[16,17].map((length,i)=>{
    const off=first+period*length,groups=new Map(structuredClone(base));
    eq(groups.get(first),[['keyup','KeyZ'],['keyup','KeyW'],['mousemove',-618,187]]);
    groups.get(first).push(...tap);assert(!groups.has(off));groups.set(off,tap);
    const commands=[...groups].sort(([a],[b])=>a-b);
    eq([commands.length,commands.flatMap(([,g])=>g).length,digest(commands)],[191,236,expected[i]]);
    return {off,commands};
  });
  const [a,b]=tapes.map(t=>t.commands);
  eq(a.flatMap((v,i)=>digest(v)===digest(b[i])?[]:[[v,b[i]]]),[[[34245,tap],[34260,tap]]]);
  if(prepared){
    const bytes=readFileSync(prepared);
    eq(sha(bytes),'fbd18a591cd948773687c6ff3d06234bea88746aee11ae0c46069a2ae85c65ef');
    eq({seed,hz,first,tapes},JSON.parse(gunzipSync(bytes)));
  }
  return tapes;
}

// In both engines: after the rule tick, before the body handles this
// tick's keys. The model's distance AFTER a stride isn't its sight range.
export function sense(s,sounds){
  const n=s.night,c=n.C[1];
  return {flash:n.P.flash,seen:c.sees,mode:c.mode,direct:c.eP,path:c.dP,
    lamp:n.posOf(c),player:[n.P.px,n.P.py,n.P.node],sounds};
}
export async function model(dir){
  const m=await museum(dir,introGame);
  eq([m.hz,m.period,m.data.rules.night,m.data.rules.dt],[hz,period,720,period/hz]);
  return m;
}
export function simulate(m,tape){
  let session;
  const senses=[];
  const data={...m.data,openSession(args){
    assert(!session);
    session=m.data.openSession(args);eq([session.brain,session.source.name],[null,'keyboard and mouse']);
    session.onStep((a,e,s)=>senses.push(sense(s,a)));
    return session;
  }};
  const r=visit({...m,data},seed,tape.commands,null,{untilCaught:true});
  eq([r.summary.stopped,senses.length,session.inputs.length,r.traces.length],['',r.beats.length,r.beats.length,r.summary.body]);
  eq(r.commands,tape.commands.filter(([k])=>k<r.summary.body));
  return {...r,senses,raw:session.inputs,story:session.story};
}

// Recompute using only trig arguments from the offline model and values
// from a BLANK page. No reference to DOM observations or either result.
// See sunrise-read.mjs. Never change Math in a running game.
export async function arithmetic(m,tape,read){
  const native={atan2:Math.atan2,sin:Math.sin,cos:Math.cos},args=new Map();
  const key=(a,b)=>[a,b,Math.sign(1/a),Math.sign(1/b)].join();
  function replay(f){
    try{Object.assign(Math,f);return simulate(m,tape);}
    finally{Object.assign(Math,native);}
  }
  const node=replay({atan2(a,b){args.set(key(a,b),[a,b]);return native.atan2(a,b);}});
  const angles=await read('angles',[...args.values()]);
  eq(angles.length,args.size);assert(angles.every(Number.isFinite));
  const index=new Map([...args.keys()].map((k,i)=>[k,angles[i]]));
  const atan2=(a,b)=>{const x=index.get(key(a,b));assert(Number.isFinite(x));return x;};
  const mid=replay({atan2}),headings=[...new Set(mid.traces.map(t=>t[4]))];
  const pairs=await read('headings',headings);
  eq(pairs.length,headings.length);assert(pairs.every(p=>p.length===2&&p.every(Number.isFinite)));
  const bank=new Map(headings.map((a,i)=>[a,pairs[i]]));
  const result=replay({atan2,sin:x=>bank.get(x)?.[0]??native.sin(x),cos:x=>bank.get(x)?.[1]??native.cos(x)});
  eq({...result.summary,inputs:node.summary.inputs},node.summary);
  eq(result.final,node.final);eq(result.beats,node.beats);
  let max=0,changed=0;
  for(const [i,row] of result.traces.entries()){
    assert(bank.has(row[4]));
    const before=node.traces[i];
    if(row.some((x,k)=>x!==before[k]))changed++;
    row.forEach((x,k)=>{
      if(k>=1&&k<=5)max=Math.max(max,Math.abs(x-before[k]));
      else eq(x,before[k]);
    });
  }
  assert(max<1e-10);
  return {result,math:{node:process.version,nodeInputs:node.summary.inputs,inputs:result.summary.inputs,
    nodeSteps:node.steps,steps:result.steps,changed,max,
    angles:angles.length,angleDeltas:[...args.values()].filter(([a,b],i)=>native.atan2(a,b)!==angles[i]).length,
    headings:headings.length,pairDeltas:headings.filter((x,i)=>native.sin(x)!==pairs[i][0]||native.cos(x)!==pairs[i][1]).length}};
}
export function sameWalk(a,b){
  const common=Math.min(a.length,b.length),delta=[];
  for(let i=0;i<common;i++){
    const x=a[i],y=b[i];
    eq(x[0],i+1);eq(y[0],i+1);eq(x.length,10);eq(y.length,10);
    if(x[7]!==y[7])delta.push([i+1,x[7],y[7]]);
    for(let j=1;j<10;j++)if(j!==7)eq(x[j],y[j],'pose mismatch at '+(i+1)+' field '+j);
  }
  eq(delta,Array.from({length:period},(_,i)=>[34246+i,false,true]));
  return {common,first:delta[0][0],last:delta.at(-1)[0],count:delta.length,
    end:a[common-1],samePath:digest(a.slice(0,common).map(t=>t.filter((v,i)=>i!==7)))};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,prepared]=process.argv.slice(2),tapes=schedules(prepared),m=await model(dir);
  console.log('Forecast only',m.pin);
  const pair=tapes.map(t=>simulate(m,t));
  for(const [i,r] of pair.entries()){
    const u=r.summary;
    console.log('off',tapes[i].off,'sent',r.commands.length,u.body,u.t,u.result,u.inputs,r.steps);
    console.log(JSON.stringify(u.story.filter(v=>v.t>=520)));
    for(const b of r.beats.filter(b=>b.t>=570.5&&b.t<=577.25)){
      const row=r.senses[b.body/period],{lamp:[x,z],seen,direct,path,mode}=row;
      const [px,pz,,yaw]=b.pose,t=Math.atan2(px-x,pz-z)-yaw;
      console.log(b.t,mode,seen,direct.toFixed(2),path.toFixed(2),
        'bearing',Math.round(Math.atan2(Math.sin(t),Math.cos(t))*180/Math.PI),JSON.stringify(b.near));
    }
  }
  console.log('ALL COMMON STEPS',sameWalk(...pair.map(r=>r.traces)));
  m.pkg.site.clean();
}
