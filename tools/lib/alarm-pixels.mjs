// R516. In the original RGB, does the target actually change sides?
// No crop, JPEG, relighting, redrawn object or diagnostic overlay is used
// for these measurements. The bounds apply only at this pose and size.
import assert from 'node:assert/strict';
import {unpack} from './van-xr-pixels.mjs';
import {eye} from './alarm-route.mjs';
import {sha} from './listener-walk.mjs';

const eq=assert.deepEqual;
const planned=['silence-4','silence-banked','silence-10','reset-4','reset-banked','reset-off'];
const at=(e,x,y)=>3*((2*y+e)*eye+x);
function colour(buf,i){
  const r=buf[i],g=buf[i+1],b=buf[i+2];
  if(r>190&&g>125&&b<90)return 'amber';
  if(r>58&&g<75&&b<65&&r>2*g)return 'red';
  if(g>160&&r<130&&b>80)return 'green';
  if(Math.max(r,g,b)<30)return 'dark';
  return 'other';
}
function readout(p,e,which){
  const row={amber:0,red:0,green:0},xs=[];
  for(let y=280;y<=360;y++)for(let x=250;x<=390;x++){
    const c=colour(p,at(e,x,y));
    if(c in row)row[c]++;
    if(c==='amber')xs.push(x);
  }
  if(which<0){
    eq([row.amber,row.red],[0,0]);assert(row.green>0);
  }else{
    assert(row.amber>0&&row.green===0&&row.red>0);
    // Each eye has its own perspective. No amber pixel is allowed
    // in the half belonging to the inactive button.
    const mid=e?305:335;
    assert(xs.every(x=>which?x>mid:x<mid),'other cap marked');
    row.bounds=[Math.min(...xs),Math.max(...xs)];
  }
  return row;
}
function lost(pressed,released,e){
  const q={lost:0,added:0,toDark:0};
  for(let y=316;y<351;y++)for(let x=258;x<378;x++){
    const i=at(e,x,y),a=colour(pressed,i),b=colour(released,i);
    if(b==='amber'&&a!=='amber'){q.lost++;if(a==='dark')q.toDark++;}
    if(a==='amber'&&b!=='amber')q.added++;
  }
  assert(q.toDark>0&&q.lost>q.added);
  return q;
}
export async function original(record,id){
  const {v,get}=record;
  const s=v.shots.find(x=>x.label===id);assert(s,id);
  const [px]=await unpack(s,get,eye);
  eq([eye,px.length,sha(px)],[640,6*eye*eye,s.frames[0].image.rgb]);
  return {px,s,r:v.log[s.index]};
}
export async function targets(record){
  eq(record.v.mode,'retake');
  const marks={},occlusion={},pixels={};
  for(const [j,k] of planned.entries()){
    const {px,r}=await original(record,k),turn=j<2?0:j<5?1:-1;
    eq([r.panel.turn,r.game.shownX,r.game.shownZ,r.game.pitch,r.game.yaw],
      [turn,26.800000071148535,38.99999983102248,-29.999999347952357,90.0000025478182]);
    pixels[k]=px;marks[k]=[0,1].map(e=>readout(px,e,turn));
  }
  for(const key of ['silence','reset']){
    const pressed=key+'-4',released=key+'-banked';
    const get=id=>record.v.log.find(x=>x.label===id);
    const a=get(pressed),b=get(released);
    eq([a.state.t+1,a.prompt,a.tell.tells[9].colour,a.look,a.panel.use,b.panel.use],
      [b.state.t,b.prompt,b.tell.tells[9].colour,b.look,true,false]);
    occlusion[key]=[0,1].map(e=>{
      const q=lost(pixels[pressed],pixels[released],e);
      eq(q.lost-q.added,marks[released][e].amber-marks[pressed][e].amber);return q;
    });
  }
  return {marks,occlusion};
}
