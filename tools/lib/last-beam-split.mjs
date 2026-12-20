// R479. Check the two outcomes against the actual source pictures, not
// between encodes with different bit rates and look-ahead decisions.
// node tools/lib/last-beam-split.mjs OLD_MOVIE NEW_MOVIE VISITS ESCAPE DECODE
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {local} from './inset-saved.mjs';
import {sha,digest} from './locker-night.mjs';
import {load} from './last-beam-read.mjs';
import {hz} from './last-beam-plan.mjs';
import {sprint} from './last-beam-sprint.mjs';

const [old,now,visits,escape,decode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);local(old,now,visits,escape,decode);
const zipped=dir=>read(join(dir,'frames.json.gz')),bytes=read(escape),report=JSON.parse(bytes);
const {measured,vision,prefix}=report,{summary:v}=JSON.parse(read(decode));
const [a,b]=[old,now].map(dir=>JSON.parse(gunzipSync(zipped(dir))));
eq([a.compared,b.compared,v.source,v.recording],[report.control,sha(bytes),sha(zipped(now)),sha(bytes)]);
eq([a.identity,b.identity],[measured.identity,measured.identity]);
eq([a.result.caughtBy,b.result.win,b.result.caughtBy],['lamp',true,null]);
const {r,page,views}=load(visits,'sprint'),{commands,begin}=sprint(576);
eq([page,views,digest(commands),b.commands],[measured.page,measured.views,report.commands,report.commands]);
eq([b.same.traces,b.same.inputs],[digest(r.traces),digest(r.inputs)]);
eq(b.same.traces,measured.walked.path);
const size=m=>[m.width,m.height,m.from,m.fps,m.step];
eq(size(a),size(b));eq(b.step*b.fps,hz);
const f=b.frames,first=f.findIndex(t=>t.body>=prefix.firstDifferent);
eq([prefix.steps,first,f[first-1].body,f[first].body],[begin,23,begin,begin+b.step]);
for(let i=0;i<=first;i++){
  const {clock,i:index,t,body,torch,phase,black,age,rgb,thumb}=f[i];
  const other=a.frames[i];
  eq([clock,index,t,body,torch,phase,black,age],
    [other.clock,other.i,other.t,other.body,other.torch,other.phase,other.black,other.age]);
  eq(rgb===other.rgb,i<first);eq(thumb===other.thumb,i<first);
}
const at=v.transitions.oldCatch;
eq([a.frames[at].phase,f[at].phase,f[at].body],['caught','night',prefix.oldHit]);

// Trace every change of heading during free movement to a mouse event.
// The game itself turns the guard to look out during entry. Keep that
// separate. The camera can turn sharply with no corresponding jump in x,z.
const pose=k=>r.traces[k-1],deg=x=>x*180/Math.PI;
const requests=r.keys.filter(([k,c])=>k>=begin&&c[0]==='mousemove');
const angles=[];let largest=0;
for(let i=first;i<f.length;i++){
  const before=f[i-1].body,after=f[i].body;
  eq([f[i].i,after-before,f[i].clock.steps-f[i-1].clock.steps],[i,b.step,b.step]);
  for(let k=before+1;k<=after;k++){
    const x=pose(k-1),y=pose(k);
    eq([x[0],y[0]],[k-1,k]);
    largest=Math.max(largest,Math.hypot(y[1]-x[1],y[2]-x[2]));
    if(y[6]!=='free'||(y[4]===x[4]&&y[5]===x[5]))continue;
    const turn={step:k,yaw:deg(y[4]-x[4]),pitch:deg(y[5]-x[5])};
    const event=requests[angles.length];
    eq(turn,vision.turns[angles.length]);eq(event[0],k-1);eq(event[4],true);
    eq(event[1],commands.find(([j])=>j===k-1)[1].find(e=>e[0]==='mousemove'));
    angles.push({...turn,frame:i,mouse:event[1].slice(1)});
  }
}
eq(angles.length,requests.length);eq(angles.map(t=>t.frame),v.transitions.turns);
eq(largest,Math.max(...report.route.map(p=>p.largest)));
const common=digest(f.slice(0,first).map(t=>t.rgb));
eq(common,digest(a.frames.slice(0,first).map(t=>t.rgb)));
console.log('R479 common raw RGB frames',first,common,'first different',first,
  'old catch',at,'max floor step in metres',largest);
console.log('R479 mouse turns',JSON.stringify(angles));
