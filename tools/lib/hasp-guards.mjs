// R674. Second reader. Never import the game, simulator, route, shutter
// program or first image meter. Count on split images and compare the
// input sent at each time, not the number of diagnostic displays.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {evidence} from './shrine-guards.mjs';
import {count} from './lattice-guards.mjs';
import {againstControl,grid} from './spill-guards.mjs';
import {halves,match,pixels,recount,support,marks,matrix,diff} from './relay-split.mjs';
const eq=assert.deepStrictEqual,rev='33f1b91360ae041a4860302f910ad46532788985';
const modes=['probe','flight','pull','bolt','now','secure'];
const sha=b=>createHash('sha256').update(b).digest('hex'),hash=x=>sha(JSON.stringify(x));
const at=(v,k)=>{const r=v.log.find(a=>a.game.steps===k);assert(r,v.mode+' step '+k);return r;};
const strikes={flight:21001,bolt:31906,now:35596};
const fixed={now:35535,secure:36135};

export function verify(v){
  const m=v.mode,hit=strikes[m],finish=fixed[m],wait=m==='secure'?600:0;
  const {rows,delta,get}=againstControl(v,'out/work/hasp521-control',
    r=>[r.cabinet,r.lampCase,r.pulses,r.signal]);
  const tail=rows.filter(r=>r.game.steps>20805),rooms=[],travel=[];
  const inside=!!finish||m==='bolt',last=v.log.at(-1);
  for(const r of tail)if(rooms.at(-1)?.[0]!==r.player.room)rooms.push([r.player.room,r.game.steps]);
  eq(rooms,[['office',20806],...finish?[['lobby',32113+wait],['paintings',33529+wait],['antiq',34453+wait]]:
    m==='bolt'?[['lobby',31849]]:[]]);
  const clicks=i=>tail.filter(r=>r.controls.left.buttons[i]).map(r=>r.game.steps);
  eq(clicks(3),m==='flight'?[20827,20902]:m==='bolt'?[31754]:[]);
  eq(clicks(4),[20806,...inside?[31352,31413]:[],...finish?[finish+48]:[],...wait?[36214]:[]]);
  eq(v.beats.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]),
    [[4440,19],[7290,6],...inside?[[21390,21]]:[]]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[5850,17625,...inside?[31545+wait]:[]]);
  if(m!=='flight'){
    const origin=at(v,21345).grasp.grip[2];
    for(const [k,mm] of [[21378,199],[21379,inside?201:199]]){
      const r=at(v,k),h=r.cur,used=mm>200;
      const d=Math.round((origin-r.grasp.grip[2])*1000);
      eq([d,h.code,h.mode,h.held,h.spent,r.pulses,r.intent.use,r.controls.left.buttons[1]],
        [mm,'H22','in',true,used,used?5:4,used,1]);
      eq(Math.round(h.d*1e6),used?200000:198421);
      travel.push([k,d,h.d,r.pulses]);
    }
    const settled=at(v,21511);
    eq([settled.player.hidden,settled.game.hidden,settled.game.phase],inside?['H22',21,'hidden']:[null,-1,'free']);
  }
  if(inside){
    eq(at(v,31412).tabletWords.lines[1],'Broken: Open case (Antiquities)');
    for(const [k,mm] of [[31534,149],[31535,151]]){
      const r=at(v,k+wait),used=mm===151,h=r.cur;
      const d=Math.round(1000*(at(v,31504+wait).grasp.grip[2]-r.grasp.grip[2]));
      eq([d,h.code,h.mode,h.held,h.spent,Math.round(h.d*1000),r.pulses,r.intent.use],
        [mm,'H22','out',true,used,Math.min(mm,150),used?6:5,used]);
      travel.push([k+wait,d,h.d,r.pulses]);
    }
    eq([31545,31546,31591].map(k=>at(v,k+wait).game.phase),['hidden','exiting','free']);
  }
  const fixes=v.beats.filter(b=>b.input.fix===2).map(b=>b.step);
  eq(fixes,finish?[-180,-75].flatMap(j=>Array.from({length:6},(_,i)=>finish+j+i*15)):[]);
  if(finish){
    const held=at(v,finish),locked=at(v,finish+1);
    eq(held.cabinet.parts.map(a=>[a.value,a.held]),[[0,false],[88.8,true]]);
    eq(locked.cabinet.parts.map(a=>[a.value,a.held]),[[0,false],[90,false]]);
    eq([held.alerts[2].worked,locked.alerts[2].worked,locked.alerts[2].fixedAt,locked.lampCase.set],
      [2.75,3,finish/60,'#30d060']);
  }
  if(hit){
    const c=v.interruption;
    eq([c.step,c.t,c.result.caughtBy,c.result.jobsFixed,c.result.hides,last.catch.steps,last.caught.black],
      [hit,(hit-1)/60,finish?'statue':'listener',finish?3:2,inside?3:2,85,true]);
    // The room torch bit is held at its last night value. Read the
    // catch beam separately: the Statue advances between flashes.
    const attack=v.shots.filter(s=>s.step===hit).map(s=>{
      const r=v.log[s.index],{since,k,beam,black,who}=r.caught;
      eq([r.catch.steps,r.game.steps,r.phase,who],[s.age??0,hit,'caught',c.result.caughtBy]);
      return [s.age??0,since,k,beam,black];
    });
    const statue=m==='now';
    eq(attack,[[0,0,0,true,false],[6,.1,0,true,false],
      [22,.367,statue ? .354 : .889,!statue,false],[42,.7,statue ? .8 : 1,true,false],
      [85,1.417,1,true,true]]);
  }else eq([last.t,last.phase,last.result],[inside?604.25:358.5,'night',null]);
  console.log('Control',m,rows.length,v.beats.length,JSON.stringify(rooms),JSON.stringify(delta));
  return [m,delta,rooms,travel,fixes,hash(rows.map(get)),hash(v.beats)];
}

function timing({now,secure}){
  const edge=at(now,31473).i+1,end=at(now,35596).i+1;
  eq([edge,end],[1022,1211]);
  const pose=r=>[r.controls,r.head,r.hand,r.game.x,r.game.z,r.game.yaw,r.game.phase,r.game.torch,r.game.tablet];
  const before=v=>v.log.slice(0,edge).map(r=>[r.game.steps,pose(r),r.actors,r.alerts]);
  eq(hash(before(now)),hash(before(secure)));
  const rest=secure.log.slice(edge,edge+10);
  for(const [i,r] of rest.entries()){
    eq(r.game.steps,31473+60*(i+1));eq(pose(r),pose(now.log[edge-1]));
  }
  for(let i=edge;i<end;i++){
    const a=now.log[i],b=secure.log[i+10];eq(pose(b),pose(a));eq(b.game.steps-a.game.steps,600);
  }
  eq([now.log[end-1].phase,secure.log[end+9].phase],['caught','night']);
  return [edge,rest.length,end-edge];
}

// Verify the exception on split images, casting rays into the texture
// plane. A centre outside it is only accepted at a touching pixel corner,
// with one channel level of change at most. Removing the tablet must also
// change that pixel in BOTH views. No screen-sized bounding-box waiver.
function refreshEye(d,e,b){
  const n=640,l=d.eyes[e],p=d.faces.picture,[width,height]=p.size;
  const m=matrix(p.world).invert().multiply(matrix(l.view)).multiply(matrix(l.proj).invert()).elements;
  const inside=(x,y)=>{
    const u=2*x/n-1,v=1-2*y/n,z=-(m[2]*u+m[6]*v+m[14])/m[10];
    const w=m[3]*u+m[7]*v+m[11]*z+m[15];
    return w>0&&Math.abs(z)<=1&&Math.abs(m[0]*u+m[4]*v+m[8]*z+m[12])*2<=width*w
      &&Math.abs(m[1]*u+m[5]*v+m[9]*z+m[13])*2<=height*w;
  };
  let centre=0,edge=0,peak=0;
  for(let i=0;i<b.live.length;i+=3){
    if(!diff(b.live,b.held,i))continue;
    const x=i/3%n,y=Math.floor(i/3/n);
    const strength=Math.max(...[0,1,2].map(j=>Math.abs(b.live[i+j]-b.held[i+j])));
    if(inside(x+.5,y+.5))centre++;
    else{
      assert(inside(x,y)||inside(x+1,y)||inside(x,y+1)||inside(x+1,y+1),'outside camera image');
      eq(strength,1);edge++;
    }
    assert(diff(b.live,b.clear,i)&&diff(b.held,b.clear,i),'not a tablet pixel');
    peak=Math.max(peak,strength);
  }
  return [centre,edge,peak];
}

export async function check(){
  sharp.cache(false);sharp.concurrency(1);
  let refresh=null;
  const {visit,decode,book,finish}=evidence(521,'hasp',rev,modes,null,'software',(m,s,images)=>{
    eq([m,s.step,s.age??0,s.draw.camera,refresh],['secure',36213,0,10,null]);
    eq([...images.keys()],['live','held','clear','again']);
    refresh=s;
  });
  const seen=[],control=[],visits={},black=[];
  let frames=0,tablet=0,figures=0,planes=0,casework=0,example,test;
  for(const [i,m] of modes.entries()){
    const v=visits[m]=visit(i);eq([v.first.seed,v.first.night],[12,1]);
    if(i)control.push(verify(v));
    for(const s of v.shots){
      const q=book.views[seen.length],r=v.log[s.index],k=s.step,id=[m,k,s.age??0];
      eq([q.m,q.k,q.age,q.t,q.phase,q.live,q.cover,q.room,q.lens],
        [...id,r.t,r.phase,s.frames[0].rgb,r.game.phase,r.player.room,hash(s.draw.eyes)]);
      const images=await decode(m,s);frames+=images.size;
      if(!i){seen.push([id,...[0,1].map(e=>count(images,e,s,q,false))]);continue;}
      const a=r.actors[s.actor];
      // Cross-check bearing by rotating the submitted root into the
      // guard's horizontal axes. No reuse of the angle subtraction.
      const [x,,z]=r.figures[s.actor].at,dx=x-r.head.x,dz=z-r.head.z;
      const h=r.head.yaw*Math.PI/180,co=Math.cos(h),sn=Math.sin(h);
      const ahead=-dx*sn-dz*co,left=dz*sn-dx*co;
      eq(q.direction,{degrees:+(Math.atan2(left,ahead)*180/Math.PI).toFixed(6),
        metres:+Math.sqrt(ahead*ahead+left*left).toFixed(6)});
      eq([q.pressed,q.tablet,q.prompt,q.cam,q.actor,q.action,q.sees,q.hide,q.grip],
        [r.game.tablet,s.draw.drawn,r.prompt,r.game.cam,a.id,a.mode,a.sees,r.player.hidden,r.controls.left.buttons[1]]);
      const pair=Object.fromEntries([...images].map(([name,b])=>[name,halves(b)]));
      const live=images.get('live');match(q,live,pair.live);
      eq(q.same,s!==refresh);
      if(s===refresh){
        eq([q.exposure,q.face,q.cam,v.cameras.slice(10).map(a=>a.step)],[10,'picture',1,[36195,36213]]);
        assert.notEqual(v.cameras[10].hash,v.cameras[11].hash);
        eq(q.redraw,[[1862,8,213],[1891,2,213]]);
      }else eq(q.redraw,null);
      if(q.black||q.dark===1){assert(!live.some(Boolean));black.push(id);}
      eq([!!pair.pursuer,!!pair.clear,!!pair.door],[!q.tablet,q.tablet,!!pair.key]);
      if(pair.pursuer)figures++;
      if(q.tablet){
        tablet++;eq(s.draw.strip,q.strip);
        if(!q.age)eq(r.tabletWords.lines,q.strip);
        else eq([m,k,q.age,r.tabletWords],['now',35596,6,null]);
        if(k===31412)example={q,live,eyes:pair.live};
      }
      const data=[id,q.direction];
      for(const e of [0,1]){
        const b=Object.fromEntries(Object.entries(pair).map(([name,values])=>[name,values[e]]));
        const d=q.eyes[e],parts=[sha(b.live)];
        if(s===refresh){
          const redraw=refreshEye(s.draw,e,b);eq(redraw,q.redraw[e]);parts.push(redraw);
          const green=3*(296*640+(e?293:341))+1;
          eq([b.live[green],b.held[green],b.again[green]],[223,10,10]);
          const held=Buffer.from(b.held);held[0]^=1;
          assert.throws(()=>refreshEye(s.draw,e,{...b,held}),/outside camera image/);
        }
        if(b.pursuer){
          const body=pixels(b.live,b.pursuer,s.head[e]);
          for(const key in body)eq(body[key],d.body[key],id.join(':')+' eye '+e+' '+key);
          parts.push(body,grid(b.live,b.pursuer,d.grid));
        }
        if(b.door){
          casework++;
          for(const [name,key] of [['door','bareDoor'],['key','bareKey']]){
            const {strong,plainStrong,...fields}=d[name],raw=b.bare??b.live,off=b[key]??b[name];
            parts.push(support(b.live,b[name],raw,off,fields));
            eq([pixels(b.live,b[name],[]).strong,pixels(raw,off,[]).strong],[strong,plainStrong]);
          }
          parts.push(marks(s,e,b,d));
          if(k===36166&&!e)test={s,b,d};
        }
        if(q.tablet)for(const key of ['face','tiles','strip']){
          parts.push(recount(s.draw,d[key].parts,e,key==='face'?q.face:key,b));planes++;
        }
        data.push(parts);
      }
      seen.push(data);
    }
  }
  const files=finish(frames),shift=timing(visits);
  assert(refresh);eq(book.totals.drift,1);
  eq([seen.length,book.views.length,figures,tablet,planes,casework],[53,53,46,6,36,18]);
  const {q,live,eyes}=example;
  assert.throws(()=>match(q,live,[eyes[1],eyes[0]]),assert.AssertionError);
  const bad=structuredClone(test.d);bad.lens.green++;
  assert.throws(()=>marks(test.s,0,test.b,bad),assert.AssertionError);
  console.log('Guards',seen.length,frames,files,tablet,planes,figures,casework,JSON.stringify(black),
    JSON.stringify(shift),hash({control,seen,shift}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check();
