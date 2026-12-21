// R521–523. Compare original RGB and both independent GL reads. These
// coordinates apply to this exact pose only. A yellow-region count is
// not evidence of a readable button, especially when text crosses it.
import assert from 'node:assert/strict';
import {original} from './alarm-pixels.mjs';
import {eye} from './hoist-route.mjs';
import {door,alarm} from './hoist-replay.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepEqual;
const rgb=(x,y,e)=>3*((2*y+e)*eye+x);
const reading=(v,name)=>v.log.find(r=>r.label===name);

function patch({px,s,r},e){
  const dome=s.label.startsWith('beacon'),panel=s.label==='panel';
  const [x,y]=dome?[e?314:325,284]:panel?[e?306:334,316]:[e?310:329,327];
  let green=0,amber=0;
  for(let v=y-13;v<=y+13;v++)for(let u=x-13;u<=x+13;u++){
    const i=rgb(u,v,e),a=px[i],b=px[i+1],c=px[i+2];
    if(Math.abs(u-x)<=3&&Math.abs(v-y)<=3)green+=b;
    if(a>208&&b>154&&c<84)amber++;
  }
  const i=rgb(240,220,e),wall=[...px.subarray(i,i+3)];
  eq(r.panel.buttons[0].ring,true);
  if(panel)assert(amber>0);
  return {x,y,green,amber,wall};
}

function bounds(old,next,e){
  const boxes=[old,next].map(({r})=>{
    const {across:[a,b],down:[c,d]}=r.inside[e];
    assert(a>0&&b<1&&c>0&&d<1);
    return [Math.floor(a*eye),Math.floor(c*eye),Math.ceil(b*eye),Math.ceil(d*eye)];
  });
  let pixels=0,left=eye,right=-1,top=eye,bottom=-1,over=0;
  let overCapBottom=-1,ringTop=eye;
  const before=patch(old,e),after=patch(next,e);
  for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const i=rgb(x,y,e),a=old.px,b=next.px;
    const close=Math.abs(x-after.x)<=13;
    if(close&&Math.abs(y-after.y)<=13&&b[i]>208&&b[i+1]>154&&b[i+2]<84)
      ringTop=Math.min(ringTop,y);
    if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
    if(close)overCapBottom=Math.max(overCapBottom,y);
    assert(boxes.some(([l,t,r,d])=>x>=l&&x<=r&&y>=t&&y<=d),'unexpected pixel '+e+' '+x+' '+y);
    if(Math.abs(x-after.x)<=7&&Math.abs(y-after.y)<=7)over++;
    pixels++;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  assert(pixels>0);
  const panel=old.s.label==='panel';
  eq(over>0,!panel);
  eq(before.wall,after.wall);
  if(panel){
    // Descenders away from the switch reach lower than the word
    // directly above it. Require a clean row across the 27 px patch,
    // checking actual changed pixels, not a line-wide bounding box.
    eq(before,after);eq([bottom,overCapBottom,ringTop],[310,305,307]);
    assert(overCapBottom+1<ringTop);
  }
  return {pixels,bounds:[left,top,right,bottom],boxes,over,before,after,
    ...(panel?{overCapBottom,ringTop}:{})};
}

async function lights(a,b){
  const decoded=[];
  for(const k of a.evidence.local){
    const old=await original(a,k),next=await original(b,k),words=!!old.r.prompt;
    eq(old.px.equals(next.px),!words,k);
    if(k==='lane'){decoded.push({k,eyes:[]});continue;}
    const eyes=[0,1].map(e=>words?bounds(old,next,e):patch(next,e));
    decoded.push({k,eyes});
  }
  const at=k=>decoded.find(d=>d.k===k).eyes;
  for(const e of [0,1]){
    for(const [i,j] of [['beacon-1','beacon-3'],['dark-2','dark-4'],['beam-2','beam-4']]){
      const x=at(i)[e],y=at(j)[e];
      assert((x.after??x).wall[1]>(y.after??y).wall[1]);
      if(!x.after)assert(x.green>y.green);
    }
    // A pixel outside the two text planes must fail that eye alone.
    const k='panel',old=await original(a,k),next=await original(b,k);
    next.px[rgb(111,225,e)]^=1;
    assert.throws(()=>bounds(old,next,e),{name:'AssertionError'});
    eq(bounds(old,next,1-e),at(k)[1-e]);
  }
  return decoded;
}

export async function pair(a,b){
  const x=a.v,y=b.v,shallow=x.mode==='shallow',prompts=[],changed=[],work=[];
  for(const k of ['mode','version','card','device','iwer','query','commands','program','before','first'])
    eq(x[k],y[k],k);
  eq([x.log.length,x.beats.length,x.shots.length],[y.log.length,y.beats.length,y.shots.length]);
  if(!shallow){eq(x.beats,y.beats);eq(x.final,y.final);}
  else{
    const first=x.beats.findIndex((r,i)=>hash(r)!==hash(y.beats[i]));
    eq(x.beats[first].t,57.25);
    eq([x.final.faults[0].fixedAt,y.final.faults[0].fixedAt],[63.5,60.25]);
  }
  for(const [i,r] of x.log.entries()){
    const s=y.log[i],k=r.label;
    for(const field of ['i','n','label','head','left','right','pads','clock','count','phase','nightSteps','views','raw','hand','rig','look'])
      eq(r[field],s[field],field+' '+i);
    if(shallow&&r.game.steps>=3436){
      if(k==='tick-12'||k==='tick-24')work.push([k,r.state.faults[0].worked,s.state.faults[0].worked]);
      continue;
    }
    const copy=structuredClone(s);
    if(copy.panel)for(const group of [copy.panel.buttons,copy.panel.parts])for(const button of group){
      assert(Object.hasOwn(button,'fromRest'));delete button.fromRest;
    }
    if(r.game.focus?.kind==='job'){
      assert(r.prompt.startsWith(door+' ('));eq(s.prompt,r.prompt.replace(door,alarm));
      copy.game.prompt=copy.prompt=r.prompt;copy.lines=[r.prompt];copy.inside=r.inside;
      prompts.push(s.game.steps);
    }
    eq(r,copy,'display '+i+' '+k);
  }
  eq(work,shallow?[['tick-12',2.75,3],['tick-24',4.25,6]]:[]);
  if(!shallow)eq(prompts.length,x.mode==='lift'?46:41);
  for(const [i,s] of x.shots.entries()){
    const k=s.label,q=y.shots[i];
    eq([s.index,s.step,s.label,s.clock],[q.index,q.step,q.label,q.clock]);
    const was=s.frames[0],now=q.frames[0],diff=now.image.rgb!==was.image.rgb;
    for(const e of [0,1])eq(now.gl[e].hash!==was.gl[e].hash,diff,k+' eye '+e);
    if(!shallow||s.step<3436)eq(diff,prompts.includes(s.step),k+' RGB');
    if(diff)changed.push(k);else eq(s,q,'unchanged stereo '+k);
  }
  if(shallow){
    assert(changed.includes('tick-24'));
    for(const [v,use,time] of [[x,false,4.25],[y,true,6]]){
      const r=reading(v,'tick-24');
      eq([r.panel.use,r.dome.light>0,!!r.prompt,r.state.faults[0].worked],[use,!use,!use,time]);
      eq(reading(v,'clear').tabletWords.lines.at(-1),'Nothing broken right now.');
    }
  }
  const decoded=x.mode==='hold'?await lights(a,b):[];
  return {mode:x.mode,prompts,work,changed,unchanged:x.shots.length-changed.length,decoded,rules:hash(y.beats)};
}
