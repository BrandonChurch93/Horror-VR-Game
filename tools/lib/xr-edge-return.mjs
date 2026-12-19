// Lead 947. Match every held frame to the original R442 failure without
// assuming that the old opaque ring still describes a new material.
// node tools/lib/xr-edge-return.mjs OLD_LOW OLD_HIGH NEW_LOW NEW_HIGH REPORT --make|--read
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readPair,sha,actors} from './xr-edge-pair.mjs';
import {compareFigure} from './figure-contrast.mjs';
import {original,measured} from './comfort-release.mjs';
const eq=assert.deepEqual;

export function single(b,n,e){
  const stride=3*n,out=Buffer.alloc(n*stride);
  eq(b.length,out.length*2);assert(e===0||e===1);
  for(let y=0;y<n;y++){
    const k=(2*y+e)*stride;
    b.copy(out,y*stride,k,k+stride);
  }
  return out;
}
function grid([body,empty,back],n,e){
  // The game's 16 grids expect the second input twice, so supply the
  // body as the reference. We only need absolute differences here.
  const r=compareFigure({width:n,height:n,channels:3,shown:single(empty,n,e),
    empty:single(body,n,e),repeat:single(back,n,e)});
  assert(r.repeatChecked&&r.invalidCount===0&&r.grid.every(g=>g.dust===0));
  return {passed:r.contrastCount,squares:r.squareRange,means:r.meanRange};
}
function rim(full,edged,n,e,soft){
  let center=0,outer=0,dim=0,brighter=0,lit=0,unlit=0;
  const a=single(full,n,e),b=single(edged,n,e),sides=[0,0,0,0];
  // A displaced sheet could still pass the contrast test. Independently
  // check the specified fade against pixel centres in each eye. Compare
  // encoded channel values, not light emitted by a physical display.
  let mismatch=0,inner=0,worst=0;
  const bands=Array.from({length:6},()=>({n:0,prior:0,now:0,want:0}));
  for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++,k+=3){
    const r=Math.hypot(x+.5-n/2,y+.5-n/2);
    const before=a[k]+a[k+1]+a[k+2],after=b[k]+b[k+1]+b[k+2];
    if(r<n/8){eq(after,before);center++;}
    if(after>before)brighter++;
    if(soft){
      const radius=r*2/n,t=Math.min(1,Math.max(0,(radius-.55)/.45));
      const share=1-.45*t*t*(3-2*t);
      const band=bands[Math.min(5,Math.max(0,Math.floor((radius-.5)*10)))];
      if(radius<=.55){
        inner++;
        if(a[k]!==b[k]||a[k+1]!==b[k+1]||a[k+2]!==b[k+2])mismatch++;
      }
      for(let j=k;j<k+3;j++)worst=Math.max(worst,Math.abs(a[j]*share-b[j]));
      band.n++;band.prior+=before;band.now+=after;band.want+=before*share;
    }
    if(r>=n*.46){
      outer++;
      if(before>24){lit++;if(!after)unlit++;}
      if(after<before){
        dim++;if(x<n/12)sides[0]++;if(x>n*11/12)sides[1]++;
        if(y<n/12)sides[2]++;if(y>n*11/12)sides[3]++;
      }
    }
  }
  assert(center&&outer&&lit&&dim&&sides.every(x=>x>0));
  eq(brighter,0);
  const fit=soft?bands.map(({n,prior,now,want})=>{
    assert(n>0&&prior>0);
    return {n,actual:now/prior,expected:want/prior};
  }):null;
  return {center,outer,dim,lit,unlit,sides,inner,mismatch,worst,fit};
}
export async function study(dir,build){
  const bytes=read(join(dir,'study.json')),r=JSON.parse(bytes);
  eq([r.rev,r.script,r.title],[build.game,build.js,'aligned']);
  const states=r.visits.map(v=>({edge:v.edge,titleSteps:v.titleSteps,
    cases:v.cases.map(c=>{
      const label=[Number(v.edge),c.state.figure.name,Number(c.state.turn!==0)].join('-');
      eq(JSON.parse(read(join(dir,label+'.json'))),c);
      assert(c.frames.every((f,i)=>f.picture>0&&(!i||f.picture>c.frames[i-1].picture)));
      return {parts:c.parts,state:c.state,shots:c.frames.map(f=>[f.step,f.masked])};
    })}));
  const photos=new Map(),rows=[];
  const receipt=await readPair(dir,(row,[a,b],n)=>{
    for(const [on,buf] of [a,b].entries()){
      const id=row.actor+'-'+Number(row.yaw!==0)+'-'+on;
      photos.set(id,buf);
    }
    if(!row.yaw)return;
    const eyes=row.eyes.map((eye,e)=>{
      const clear=grid(a,n,e),border=grid(b,n,e),aperture=rim(a[0],b[0],n,e,build===measured);
      assert(eye.changedOff>0);eq(clear.passed,16);
      if(build===original){
        eq([eye.changedOn,eye.blackened,border.passed,border.squares],[0,eye.changedOff,0,[0,0]]);
      }
      return {eye:eye.eye,off:eye.changedOff,on:eye.changedOn,black:eye.blackened,bounds:eye.changedBounds,
        clear,border,aperture};
    });
    rows.push({actor:row.actor,step:row.steps,eyes});
  });
  eq(rows.map(r=>r.actor),actors);eq(receipt.eyePixels,r.eyePixels);
  return {sha:sha(bytes),rev:r.rev,states,photos,n:r.eyePixels,rows};
}
export async function match(then,now,n){
  const old=await study(then,original),cur=await study(now,measured);
  eq([old.n,cur.n],[n,n]);eq(cur.states,old.states);
  const same=[],changed=[];
  for(const [key,oldSet] of old.photos){
    const set=cur.photos.get(key);
    for(const [i,b] of set.entries()){
      const optionOnDuringTurn=key.endsWith('-1-1');
      eq(b.equals(oldSet[i]),!optionOnDuringTurn,key+' sample '+i);
      (optionOnDuringTurn?changed:same).push(sha(b));
    }
  }
  eq([same.length,changed.length],[27,9]);
  const failures=[];
  for(const row of cur.rows)for(const e of row.eyes){
    const x=e.aperture;
    if(!e.on||e.black||e.border.passed!==16||x.unlit||x.mismatch||!x.inner||
      x.worst>2||x.fit.some(h=>Math.abs(h.actual-h.expected)>.01))failures.push([row.actor,e.eye]);
  }
  return {n,previous:old.sha,trial:cur.sha,state:sha(JSON.stringify(cur.states)),rows:cur.rows,
    identical:same.length,changed:changed.length,failures};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [l,h,a,b,file,mode,...rest]=process.argv.slice(2);
  assert(file&&!rest.length&&['--make','--read','--strict'].includes(mode));
  const low=await match(l,a,320),high=await match(h,b,800);
  eq(low.state,high.state);
  const result={limit:'Staged figures, two eye sizes, one pose and turn. Not a human recognition or comfort claim.',low,high};
  const data=Buffer.from(JSON.stringify(result,null,2)+'\n');
  if(mode==='--make')write(file,data,{flag:'wx'});else assert(read(file).equals(data));
  console.log(result.limit);
  for(const run of [low,high]){
    for(const row of run.rows)for(const e of row.eyes){
      console.log(run.n,row.actor,e.eye,e.off,e.on,e.black,e.border.passed,e.border.squares,e.border.means,
        e.aperture.dim,'dimmed',e.aperture.unlit,'lost lit');
    }
    console.log('Changed only during turn with border:',run.changed,'exact controls:',run.identical,'failing',run.failures);
    if(mode==='--strict'&&run.failures.length)process.exitCode=2;
  }
  console.log('TURN RECEIPT',sha(data));
}
