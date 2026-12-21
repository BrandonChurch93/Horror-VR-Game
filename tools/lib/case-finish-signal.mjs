// R504. What made it to the eye? A tint read back from a mesh could
// still be completely hidden. Sample the visible lens across all three
// head angles in these two visits, before JPEG or any enlargement.
// node tools/lib/case-finish-signal.mjs SNEAK EARLY FULL
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {marks,finish,endTurn} from './case-finish-route.mjs';
import {review} from './case-finish-pair.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
const px=(frame,e,x,y)=>{
  assert(frame.length===640*320*3&&[0,1].includes(e)&&x>=0&&y>=0&&x<320&&y<320);
  const k=3*(640*y+320*e+x);
  return [frame[k],frame[k+1],frame[k+2]];
};
const lookup={'#ff2a1a':'red','#400000':'dim','#30d060':'green'};
const flag=([r,g,b])=>r>=220&&g<115&&b<95?'red':
  r>=80&&r<150&&g<45&&b<45?'dim':g>=220&&r<140&&b>100?'green':null;
function pad(k,e){
  // x and y measured on the early recording. The smaller of the two
  // marks is the one further from the hand. Do not scan for a best pixel.
  if(k===7203||k===7398)return [e?8:25,220];
  return [e?17:33,k===7156||k===7351?176:147];
}
export function samples(run){
  const {v,pixels}=run,rows=[];
  eq(v.eye,320);eq(pixels.length,marks.length);
  const done=v.mode==='early'?finish:endTurn;
  for(const [i,s] of v.shots.entries()){
    const r=v.log[s.index],k=s.step,{lens,tell}=r.signal;
    eq([k,lens.shown,lens.glow,lens.at,lens.size,lens.turn,tell.colour],
      [marks[i],true,1,[59.194,1.25,22.88],[.03,.05,.012],-90,lens.colour]);
    const colour=lookup[lens.colour];assert(colour);
    eq(colour,k>=done?'green':r.t%0.5===0?'red':'dim');
    const probes=[0,1].map(e=>{
      const [x,y]=pad(k,e),values=[];
      for(let j=y-1;j<=y+1;j++)for(let a=x-1;a<=x+1;a++){
        const rgb=px(pixels[i],e,a,j);
        eq(flag(rgb),colour,'lens '+k+' eye '+e+' at '+a+','+j+': '+rgb);
        values.push(rgb);
      }
      return {x,y,centre:values[4],block:hash(values)};
    });
    rows.push({k,t:r.t,colour,probes});
  }
  const tally=Object.fromEntries(Object.values(lookup).map(key=>[key,rows.filter(s=>s.colour===key).length]));
  return {mode:v.mode,firstGreen:rows.find(s=>s.colour==='green').k,tally,eyes:2*rows.length,rows};
}

// The row of camera information is common to both tablet textures.
// Count a conservative colour intersection in a fixed inset of the
// footer, not all changed pixels and not the different job line itself.
// It says nothing about whether someone can read it or how long they look.
export function footer(a,b){
  const i=marks.indexOf(7203),j=marks.indexOf(7398);
  const row=(q,n)=>q.v.log[q.v.shots[n].index];
  const u=row(a,i),v=row(b,i);
  eq([u.game.tablet,v.game.tablet,!!u.prompt,v.prompt,u.words.jobs.length,v.words.jobs.length],
    [true,true,true,null,1,0]);
  eq(u.words.lines[0],v.words.lines[0]);
  eq([u.t,u.head,u.rig,u.eyes,u.torch],[v.t,v.head,v.rig,v.eyes,v.torch]);
  eq([row(a,j).words.jobs,row(b,j).words.jobs],[[],[]]);
  const warm=([r,g,b])=>r>120&&g>115&&b+5<r;
  const type=([r,g])=>g>80&&r+10<g;
  return [0,1].map(e=>{
    let cream=0,base=0,coincident=0,control=0,second=0;
    const left=e?66:94,top=165,right=left+82,bottom=168;
    for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
      const first=warm(px(a.pixels[i],e,x,y)),other=px(b.pixels[i],e,x,y);
      if(first)cream++;
      if(type(other))base++;
      if(first&&type(other))coincident++;
      if(warm(other))control++;
      if(warm(px(a.pixels[j],e,x,y))||warm(px(b.pixels[j],e,x,y)))second++;
    }
    eq([control,second],[0,0]);assert(cream>0&&coincident>0&&base>=coincident);
    return {eye:e?'right':'left',box:[left,top,right,bottom],cream,base,coincident,control,second};
  });
}
export function signal(runs){
  const lenses=runs.map(samples);
  eq(lenses.map(q=>q.firstGreen),[finish,endTurn]);
  return {lenses,footer:footer(...runs)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);eq(paths.length,3);
  const {runs}=await review(...paths);
  console.log('Signal',JSON.stringify(signal(runs)));
}
