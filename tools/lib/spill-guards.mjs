// R673. Independent software index, controller comparison and two eye
// recount. No game, first image meter, or generated route in this reader.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {evidence} from './shrine-guards.mjs';
import {count} from './lattice-guards.mjs';
import {halves,pixels,match,recount} from './relay-split.mjs';
const eq=assert.deepStrictEqual,rev='33f1b91360ae041a4860302f910ad46532788985';
const modes=['probe','sprint','later','shallow','restore','walk'];
const sha=b=>createHash('sha256').update(b).digest('hex');
const hash=obj=>sha(JSON.stringify(obj));
const trace=v=>v.log.filter(r=>r.game.steps>0&&!r.catch?.steps);
const at=(v,k)=>v.log.find(r=>r.game.steps===k);

// Raw inputs, step numbers and rule events are exact. Record the largest
// residual in derived numeric fields of the two viewport sizes.
function compare(a,b,path,delta){
  if(a===b)return;
  if(typeof a==='number'&&typeof b==='number'){
    const d=Math.abs(a-b);
    assert(d<=2**-40,path+': '+a+' vs '+b);
    delta.peak=Math.max(d,delta.peak);delta.differences++;
    return;
  }
  if(!a||!b||typeof a!=='object'||typeof b!=='object')return eq(a,b,path);
  eq(Array.isArray(a),Array.isArray(b),path);eq(Object.keys(a),Object.keys(b),path);
  for(const k of Object.keys(a))compare(a[k],b[k],path+'.'+k,delta);
}
export function againstControl(v,dir,more=()=>[]){
  const m=v.mode,rows=trace(v),delta={peak:0,differences:0};
  const soft=JSON.parse(gunzipSync(readFileSync(dir+'/'+m+'-visit.json.gz')));
  assert(soft.card.includes('SwiftShader'));
  eq([soft.card,soft.version,soft.eye,v.eye],[v.card,v.version,144,640]);
  eq([soft.summary,soft.first,soft.commands],[v.summary,v.first,v.commands]);
  const routes=u=>trace(u).map(r=>[r.i,r.game.steps,r.t,r.clock-u.log[0].clock,r.controls]);
  const hit=u=>u.interruption&&{...u.interruption,clock:u.interruption.clock-u.log[0].clock};
  for(const u of [v,soft])eq([u.log[0].phase,u.log[0].game.steps],['title',0]);
  eq(hash(routes(soft)),hash(routes(v)),m+' raw controller clock');
  const get=r=>[r.game,r.head,r.hand,r.cur,r.intent,r.player,r.actors,r.alerts,r.recorder,r.grasp,r.tabletWords,...more(r)];
  compare(trace(soft).map(get),rows.map(get),m+'.motion',delta);
  compare(soft.beats,v.beats,m+'.rules',delta);
  compare(hit(soft),hit(v),m+'.contact',delta);
  return {rows,delta,get};
}
function verify(v){
  const m=v.mode,{rows,delta,get}=againstControl(v,'out/work/spill520-software');
  const delay=m==='later'?600:0,end=({sprint:18826,later:19171})[m];
  const tail=rows.filter(r=>r.game.steps>7964);
  const press=i=>tail.filter(r=>r.controls.left.buttons[i]).map(r=>r.game.steps);
  eq(press(1),Array.from({length:8},(_,j)=>17604+j+delay));
  eq(press(4),[17477,17538,...end?[]:[m==='walk'?20714:22312]]);
  eq(press(5),end?[]:[m==='walk'?20760:22358]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[5850,17625+delay]);
  eq(v.beats.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]),[[4440,19],[7290,6]]);
  const gesture=[];
  for(const [k,mm,grip] of [[17584,151,0],[17604,0,1],[17610,149,1],[17611,151,1]]){
    const r=at(v,k+delay),used=!!grip&&mm===151;
    const reading=[Math.round(1000*(r.hand[0]-53.75))+0,r.controls.left.buttons[1],
      r.cur.code,r.cur.mode,r.cur.held,r.intent.use,r.pulses];
    eq(reading,[mm,grip,'H7','out',!!grip,used,used?4:3]);gesture.push(reading);
  }
  const rooms=[];
  for(const r of tail)if(rooms.at(-1)?.[0]!==r.player.room)rooms.push([r.player.room,r.game.steps]);
  eq(rooms.map(x=>x[0]),['plant','corridor','antiq','hall',...end?[]:['lobby','office']]);
  const first=tail.find(r=>r.game.phase==='free');
  eq([first.game.steps,first.game.x,first.game.z],
    [(m==='shallow'||m==='restore'?17671:17690)+delay,53.6,3.5]);
  const ticks=v.beats.filter(b=>b.input.fix===1).map(b=>b.step),last=v.log.at(-1);
  if(end){
    const c=v.interruption;
    eq([c.step,c.t,c.result.reason,c.result.caughtBy,c.result.jobsFixed,c.result.hides,last.catch.steps,
      last.caught.black,ticks],[end,(end-1)/60,'caught','listener',1,2,85,true,[]]);
    eq(at(v,end-1).actors[2].mode,'hunt');
  }else{
    const done=m!=='shallow',k=m==='walk'?20143:21741,down=at(v,k),j=last.alerts[1];
    const finish=m==='walk'?20610:22215;
    eq(ticks,done?Array.from({length:32},(_,i)=>finish-15*(31-i)):[]);
    eq([Math.round(1000*(36.2-down.grasp.tip[2])),down.recorder.pressed,down.recorder.use],
      [done?8:5,done?0:-1,done]);
    eq([j.code,j.worked,j.fixedAt,last.game.cam,last.tabletWords.name,last.outage],
      ['J11',done?8:0,done?finish/60:-1,1,'Great Hall',!done]);
    if(done)eq(at(v,finish+1).signal.set,'#30d060');
  }
  console.log('Control',m,rows.length,v.beats.length,JSON.stringify(rooms),JSON.stringify(delta));
  return [m,delta,rooms,gesture,ticks,hash(rows.map(get)),hash(v.beats)];
}

// Sum luma in independent four-pixel strips of the already split eyes.
// No lightening, text replacement or comparison to the software images.
export function grid(live,off,record){
  const n=640,Y=(a,k)=>(.2126*a[k]+.7152*a[k+1]+.0722*a[k+2])/16;
  let cells=0,sum=0,bright=0;
  for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){
    let a=0,b=0;
    for(let j=0;j<4;j++)for(let i=3*((y+j)*n+x),z=i+12;i<z;i+=3){
      a+=Y(live,i);b+=Y(off,i);
    }
    const d=Math.abs(a-b);
    if(d>12){cells++;sum+=d;bright+=+(a>b);}
  }
  const mean=cells?+(sum/cells).toFixed(1):0;
  eq([record.changed,record.bright,record.meanDifference,record.clears],[cells,bright,mean,cells>=12&&mean>=16]);
  return [cells,bright,mean];
}
export async function check(){
  sharp.cache(false);sharp.concurrency(1);
  const {visit,decode,book,finish}=evidence(520,'spill',rev,modes,null,'software');
  const seen=[],control=[],visits={},pressed=new Map(),dark=[];
  let frames=0,tablet=0,figures=0,planes=0,example;
  for(const [i,m] of modes.entries()){
    const v=visits[m]=visit(i);
    eq([v.first.seed,v.first.night],[12,1]);
    if(i)control.push(verify(v));
    for(const s of v.shots){
      const q=book.views[seen.length],r=v.log[s.index],k=s.step,id=[m,k,s.age??0];
      eq([q.m,q.k,q.age,q.t,q.phase,q.live,q.cover,q.room,q.lens],
        [...id,r.t,r.phase,s.frames[0].rgb,r.game.phase,r.player.room,hash(s.draw.eyes)]);
      const images=await decode(m,s);frames+=images.size;
      if(!i){
        seen.push([id,...[0,1].map(e=>count(images,e,s,q,false))]);continue;
      }
      eq([q.mode,q.actor,q.outage,q.tablet,q.prompt,q.cam,q.black,q.grip],
        [r.actors[2].mode,r.actors[2],r.outage,r.game.tablet,r.prompt,r.game.cam,!!r.caught?.black,r.controls.left.buttons[1]]);
      const pair=Object.fromEntries([...images].map(([name,b])=>[name,halves(b)]));
      const live=images.get('live');
      match(q,live,pair.live);
      if(q.black||q.dark===1){assert(!live.some(Boolean));dark.push(id);}
      if(pair.enemy)figures++;
      if(q.tablet){
        tablet++;eq([r.tabletWords.lines,r.tabletWords.noPicture],[q.strip,q.card]);
        if(!example)example={q,live,eyes:pair.live};
      }
      const data=[id];
      for(const e of [0,1]){
        const b=Object.fromEntries(Object.entries(pair).map(([name,[left,right]])=>[name,e?right:left]));
        const d=q.eyes[e],parts=[sha(b.live)];
        if(b.enemy){
          const body=pixels(b.live,b.enemy,s.head[e]);
          for(const key in body)eq(body[key],d.seen[key],id.join(':')+' eye '+e+' '+key);
          parts.push(body,grid(b.live,b.enemy,d.grid));
        }
        if(q.tablet)for(const key of ['face','tiles','strip']){
          parts.push(recount(s.draw,d[key].parts,e,key==='face'?q.face:key,b));planes++;
        }
        data.push(parts);
      }
      if(['restore','shallow'].includes(m)&&[21741,21981,22216,22356,22403].includes(k)){
        const bare=pair.bare??pair.live;
        if(m==='shallow')pressed.set(k,{q,bare});
        else{
          const other=pressed.get(k);eq(other.q.lens,q.lens);eq(other.q.head,q.head);
          const diff=bare.map((b,i)=>pixels(b,other.bare[i],[]).changed);
          console.log('Paired change without prompt',k,...diff);
          assert(diff.every(x=>x>0));pressed.delete(k);
        }
      }
      seen.push(data);
    }
  }
  const files=finish(frames);
  eq([seen.length,book.views.length,figures,pressed.size,planes],[58,58,22,0,tablet*6]);
  const {q,live,eyes}=example;
  assert.throws(()=>match(q,live,[eyes[1],eyes[0]]),{code:'ERR_ASSERTION'});
  const {restore,shallow,sprint,later}=visits;
  eq(trace(restore).map(r=>r.game.steps),trace(shallow).map(r=>r.game.steps));
  const run=(v,delay)=>trace(v).filter(r=>r.game.steps>17558+delay).map(r=>
    [r.game.steps-delay,r.controls,r.game.x,r.game.z,r.game.pace,r.game.yaw]);
  const x=run(sprint,0),y=run(later,600);
  eq(x.slice(0,y.length),y);
  console.log('Guards',seen.length,frames,files,tablet,planes,figures,JSON.stringify(dark),y.length,hash({control,seen}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check();
