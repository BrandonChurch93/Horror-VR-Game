// R525–526. Matched, ungraded RGB, from both eyes independently.
// These patches are fixed by the tested poses, not general detectors.
import assert from 'node:assert/strict';
import {original} from './alarm-pixels.mjs';
import {wait,hold} from './recorder-replay.mjs';
import {eye} from './recorder-route.mjs';
import {sha,hash} from './listener-walk.mjs';
import {samples} from './recorder-pins.mjs';

const eq=assert.deepEqual,at=(e,x,y)=>3*((2*y+e)*eye+x);
const tablet=new Set(['before','break','alert','clear','next']);

function image({px,r},e){
  const {label:k}=r,x=e?228:296,lines=[0,0],rows=[];
  const down=['break','alert'].includes(k);
  let bright=0;
  // Interior of the feed. Exclude both the changing clock and the tiles.
  for(let y=300;y<=430;y++){
    const i=at(e,x-90,y);
    rows.push(px.subarray(i,i+181*3));
    for(let u=x-90;u<=x+90;u++){
      const j=at(e,u,y),a=px[j],b=px[j+1],c=px[j+2];
      if(a+b+c>=145)bright++;
      if(a>150&&a<236&&b>85&&b<187&&c>25&&c<140&&a>1.17*b)lines[+(y>=350)]++;
    }
  }
  eq([r.tabletWords.camera,!!r.tabletWords.noPicture,r.tabletWords.jobs.length],
    [k==='next'?5:4,down,+down]);
  if(down)assert(lines[0]>100&&lines[1]>300&&bright<1500);
  else {eq(lines,[0,0]);assert(bright>7000);}
  return {bright,warning:lines,rgb:sha(Buffer.concat(rows))};
}

function panel({px,r},e){
  const near=r.label!=='metre',x=near?(e?324:352):(e?322:341),y=near?319:317;
  let red=0,green=0,amber=0,lens=0;
  for(let v=303;v<=340;v++)for(let u=260;u<=390;u++){
    const i=at(e,u,v),a=px[i],b=px[i+1],c=px[i+2];
    if(a>155&&b<110&&c<88)red++;
    if(b>150&&a<115)green++;
    if(a>180&&b>120&&c<90)amber++;
    if(Math.abs(x-u)<=2&&Math.abs(y-v)<=2&&a>=246&&b>=246&&c>=110)lens++;
  }
  const on=r.state.faults[0].worked===8;
  eq([r.panel.buttons[0].ring,green>0,red>0,lens>0],[!on,on,!on,!!r.boot.lit]);
  if(on)assert(green>600&&amber===0);
  else if(near)assert(red>600&&amber>0);
  return {red,green,amber,lens};
}

function changes(old,next,e){
  const {px:a}=old,{px:b,r}=next,far=r.label==='metre';
  const boxes=[old,next].map(q=>{
    const {across:[l,h],down:[t,v],whole}=q.r.inside[e];
    assert(whole&&l>0&&h<1&&t>0&&v<1);
    return [Math.floor(l*eye),Math.floor(t*eye),Math.ceil(h*eye),Math.ceil(v*eye)];
  });
  // At one metre the gold ring is centred inside the text plane. Test
  // the changed pixels, not an inference from the plane width alone.
  const x0=far?(e?310:329):(e?306:335),y0=far?318:320;
  let pixels=0,left=eye,right=-1,top=eye,bottom=-1,over=0;
  for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const i=at(e,x,y);
    if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
    assert(boxes.some(([l,t,h,v])=>l<=x&&x<=h&&t<=y&&y<=v),'change outside words '+r.label+' '+e+' '+x+' '+y);
    if(Math.abs(x-x0)<=7&&Math.abs(y-y0)<=7)over++;
    pixels++;left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
  }
  assert(pixels>0);
  const before=panel(old,e),after=panel(next,e);
  if(!far){assert(bottom<303);eq(over,0);eq(before,after);}
  return {pixels,bounds:[left,top,right,bottom],boxes,over,before,after};
}

async function views(a,b){
  const decoded=[];
  for(const k of samples[a.v.mode]){
    const old=await original(a,k),next=await original(b,k),changed=old.r.game.focus?.kind==='job';
    eq(old.px.equals(next.px),!changed,k);
    const eyes=[0,1].map(e=>changed?changes(old,next,e):tablet.has(k)?image(next,e):
      k.startsWith('tick-')?panel(next,e):{unchanged:true});
    if(k==='short')for(const e of [0,1]){
      // A one-channel, one-pixel corruption away from the two planes
      // must be caught in this eye only. Alter a copy, not the evidence.
      const copy={...next,px:Buffer.from(next.px)};
      copy.px[at(e,100,214)]^=1;
      assert.throws(()=>changes(old,copy,e),/change outside words/);
      eq(changes(old,copy,1-e),eyes[1-e]);
    }
    decoded.push({k,eyes});
  }
  for(const e of [0,1]){
    const get=k=>decoded.find(d=>d.k===k).eyes[e];
    if(a.v.mode==='hold'){
      eq(get('break').rgb,get('alert').rgb);
      for(const k of ['before','clear','next'])assert(get(k).rgb!==get('break').rgb);
      assert(get('clear').rgb!==get('next').rgb);
    }else{
      assert(get('tick-16').after.lens>0&&get('tick-20').after.lens>0);
      eq(get('tick-21').after.lens,0);
      assert(get('tick-32').after.red>0&&get('tick-36').green>0);
    }
  }
  return decoded;
}

export async function pair(a,b){
  const x=a.v,y=b.v,prompts=[],changed=[];
  for(const key of ['mode','version','card','device','iwer','query','commands','program','before','first','final','beats'])
    eq(x[key],y[key],key);
  eq([x.log.length,x.beats.length,x.shots.length],[116,210,37]);
  eq([x.log.length,x.shots.length],[y.log.length,y.shots.length]);
  for(const [i,r] of x.log.entries()){
    const s=y.log[i],copy=structuredClone(s);
    if(r.game.focus?.kind==='job'){
      assert(r.prompt.startsWith(wait+' ('));eq(s.prompt,r.prompt.replace(wait,hold));
      eq([s.game.prompt,s.lines],[s.prompt,[s.prompt]]);
      copy.game.prompt=copy.prompt=r.prompt;copy.lines=[r.prompt];copy.inside=r.inside;
      prompts.push(s.game.steps);
    }
    eq(r,copy,'non-caption data '+i+' '+r.label);
  }
  eq(prompts.length,x.mode==='lift'?46:41);
  for(const [i,s] of x.shots.entries()){
    const q=y.shots[i],k=s.label,was=s.frames[0],now=q.frames[0];
    eq([s.index,s.step,k,s.clock],[q.index,q.step,q.label,q.clock]);
    const diff=prompts.includes(s.step);
    eq(was.image.rgb!==now.image.rgb,diff,k+' RGB');
    for(const e of [0,1])eq(was.gl[e].hash!==now.gl[e].hash,diff,k+' eye '+e);
    if(diff)changed.push(k);else eq(s,q,'unchanged '+k);
  }
  const decoded=await views(a,b);
  return {mode:x.mode,prompts,changed,unchanged:x.shots.length-changed.length,decoded,rules:hash(y.beats)};
}
