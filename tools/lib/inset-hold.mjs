// J9. The squeeze switch, ownership of a handle, repair credit, and
// contact with the visible handle are four separate observations.
import assert from 'node:assert/strict';
import {readdirSync,readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {digest,sha} from './locker-night.mjs';
import {gloves,close,points,gripAt,mm} from './inset-record.mjs';
import {dip} from './inset-dip.mjs';
import {rules} from './plug-check.mjs';
import {verifyWood} from './pa-wood.mjs';
import {replies} from './mist-check.mjs';
import {gl} from './xr-edge-pair.mjs';
import {decode} from './mist-save.mjs';
import {local} from './inset-saved.mjs';

const eq=assert.deepEqual;
const codes={low:2897,edge:2901,centre:2912,let:2917};
const dist=(a,b)=>Math.hypot(...a.map((v,k)=>v-b[k]));
const near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<2e-6,a+' vs '+b);
const outside=x=>x.k<=2882||x.k>2912;
const below=(point,d)=>[point[0],point[1]-d,point[2]];
const state=({tag,k,t,n,asked,xyz,grip,...v})=>v;
const skeleton=({k,working,light,...v})=>v;

export function hold(a,base,plan){
  const {history:h,counters:c,skin}=a,{fix}=plan.m.xr;
  eq([fix.grip,fix.hold,fix.slack,plan.m.hz,plan.m.period],[.12,.2,.03,60,15]);
  eq(a.test,'dip');eq(a.inputs,dip());eq(!!a.hatch,false);
  for(const k of ['release','view','query','size','version','card','served','row','device',
    'commands','errors','title','entry','hand','path'])eq(a[k],base[k],k);
  const rest=({hand,...v})=>v;
  eq(digest(rest(h)),digest(rest(base.history)),'walk, keys, pose, geometry or rule history changed');
  eq(h.hand.filter(outside),base.history.hand.filter(outside),'unrelated hand input changed');
  eq([a.inputs.length,h.hand.length,skin.rows.length,c.length],[62,65,65,65]);
  eq(c.map(x=>x.k),h.hand.map(x=>x.k));
  eq(skin.rows.map(x=>x.k),h.hand.map(x=>x.k));
  const materialize=({rows,shapes})=>rows.filter(outside).map(({working,light,...v})=>
    ({...v,working:shapes[working],light:shapes[light]}));
  eq(digest(materialize(skin)),digest(materialize(base.skin)),'other skinned poses changed');
  eq(skin.models,base.skin.models);
  const i=h.hand.findIndex(r=>r.tag==='park'),start=h.hand[i],r=skin.rows[i];
  eq([start.k,start.worked,start.held,start.grab,start.use,start.travel,start.turn],
    [2882,0,[true,false],true,false,[0,0],0]);
  close(start.grip,gripAt(0));
  const original=points(skin.shapes[r.working]);
  let largestPoseError=0,largestVertexError=0;
  const path=[];
  for(let j=0;j<=31;j++){
    const index=i+j,x=h.hand[index],record=c[index],sample=skin.rows[index],action=a.inputs[index-3];
    const open=j===31,d=-action.rise/1000,tag=action.tag;
    eq([x.k,x.tag,x.n,x.grab],[2882+j+(open?4:0),tag,action.steps,!open]);
    if(j>0&&!open)eq([x.n,action.part,action.mm],[1,'leaf',0]);
    eq(x.t,h.steps[Math.ceil(x.k/15)-1][1]);
    if(open)eq([x.tag,x.worked,x.held,x.use,x.travel],['let',0,[false,false],false,[0,0]]);
    else eq(state(x),state(start),tag+' left the original grip');
    eq([record.takes,record.lets,record.held],[1,open?1:0,!open],tag);
    eq(record.held,x.held[0]);assert(d>=0&&d<fix.hold);
    const want=below(gripAt(0),d),actual=dist(x.grip,x.at[0]);
    close(x.asked,want);close(x.grip,want);close(x.xyz,below(start.xyz,d));
    largestPoseError=Math.max(largestPoseError,dist(x.grip,want));
    near(record.far,actual);near(record.off,actual);near(record.ahead,0);
    assert(record.off<fix.hold);
    eq(skeleton(sample),skeleton(r));eq(skin.shapes[sample.light],skin.shapes[r.light]);
    if(!open){
      const pts=points(skin.shapes[sample.working]);eq(pts.length,original.length);
      for(const [k,v] of pts.entries()){
        const error=dist(v,below(original[k],d));assert(error<2e-6,tag+' changed the closed hand');
        largestVertexError=Math.max(largestVertexError,error);
      }
    }
    path.push({tag,index,k:x.k,t:x.t,downMm:mm(start.grip[1]-x.grip[1]),offMm:mm(record.off),
      aheadMm:mm(record.ahead),takes:record.takes,lets:record.lets,held:record.held,worked:x.worked});
  }
  // Check measured offsets against independent anchors, not a relabelled
  // upward run or a 199 mm grip taken from rest outside the 120 mm sphere.
  eq(path.map(q=>q.downMm),[0,15,30,45,60,75,90,105,120,135,140,141,142,143,145,
    150,160,175,190,199,180,160,150,140,120,100,80,60,40,20,0,0]);
  eq(path.filter(t=>['park','low','edge','rise','centre','let'].includes(t.tag)).map(q=>[q.tag,q.k]),
    [['park',2882],['low',2897],['edge',2901],['rise',2904],['centre',2912],['let',2917]]);
  const one=tag=>skin.rows[path.find(q=>q.tag===tag).index].working;
  eq(one('rise'),one('low'));eq(one('centre'),one('park'));assert.notEqual(one('let'),one('centre'));
  const last=h.hand.at(-1);
  eq([last.tag,last.k,last.fixed,last.worked,last.grab,last.held],['release',3299,53.75,2,false,[false,false]]);
  return {path,vertices:original.length,largestPoseErrorMm:largestPoseError*1000,
    largestVertexErrorMm:largestVertexError*1000,common:h.hand.filter(outside).length};
}

async function pictures(dir,a,base,plan){
  const tags=Object.keys(codes),keys=Object.keys(a.files),cache=new Map(),images={};
  eq(a.frames.map(f=>f.tag),tags);
  eq(a.frames.map(f=>f.raw).sort(),keys.sort());
  eq(readdirSync(dir).sort(),['session.json.gz',...keys.map(k=>a.files[k].path)].sort());
  const park=base.frames.find(f=>f.tag==='take').state;
  let last=0;
  for(const {tag,state:s,eyes,raw,png,gl:log,width,height} of a.frames){
    const step=codes[tag],rule=Math.ceil(step/plan.m.period),beat=a.history.steps[rule-1];
    const {tag:name,n,asked,xyz,lightAt,body,fixed,...xr}=a.history.hand.find(x=>x.k===step);
    eq(name,tag);eq(s.xr,xr);
    eq([s.k,s.t,s.rule,s.lit,s.fx,[s.job]],[step,beat[1],rule,beat[9],beat[7],beat[6]]);
    eq([s.job.code,s.job.worked,s.job.fixedAt,s.job.secs,s.fx.pa],['J9',0,-1,2,true]);
    for(const k of ['views','pose','room','message','beam','torch','tablet'])eq(s[k],park[k],tag+' '+k);
    const {colour,...piece}=s.piece,{colour:old,...same}=park.piece;
    eq(piece,same);eq(colour,s.t*2%1<.5?'#ff2a1a':'#400000');
    eq([eyes.step,eyes.views,eyes.beam,eyes.settings,eyes.head],[step,2,true,xr.light,a.entry.pose]);
    eq([width,height,a.files[raw].width,a.files[raw].height],[1280,640,1280,640]);
    assert(/^[0-9a-f]{64}$/.test(png)&&eyes.frame>last&&s.calls<195);last=eyes.frame;
    const rgb=await decode(dir,a.files,raw,cache);
    eq(log,[gl(rgb,640,0),gl(rgb,640,1)]);assert(log.every(x=>x.lit>0&&x.mean>0));
    images[tag]={raw,step,t:s.t,colour,calls:s.calls,eyes:log};
  }
  return images;
}

export async function heldVisit(dir,base,plan,ref){
  local(dir);
  const bytes=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(bytes,{maxOutputLength:12e6}));
  const progress=hold(a,base,plan);
  replies(a.requests,plan);
  const work=rules(a,ref),wood=verifyWood(a,plan.wood),data=gloves(a,plan,{dip:true});
  const images=await pictures(dir,a,base,plan);
  const meta={dir,hand:a.hand,session:sha(bytes),inputs:digest(a.inputs),counters:digest(a.counters),
    requests:a.requests.length,card:a.card,version:a.version,work,wood,data,images,progress};
  return {a,meta};
}
