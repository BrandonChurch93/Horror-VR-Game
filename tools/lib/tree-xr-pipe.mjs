// R559. Keep the ENTIRE successful tree visit, including the original
// title packets. Append only pad samples. Nothing here reads the guard,
// the job, or the Listener to steer a controller.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {engine} from './dock-throw-replay.mjs';
import {tape,gripOffset,hands} from './tree-xr-route.mjs';
import {run} from './tree-xr-replay.mjs';
import {hz,per,rules,map,sha,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,rad=Math.PI/180,f=Math.fround;
const job=map.jobs.find(v=>v.code==='J4'),props=JSON.parse(read('data/props.json'));
const wheel=props.valve_wheel,hub=wheel.place.find(o=>o.code===job.code);
const rim=JSON.parse(read('data/rooms.json')).storage.own_things.find(o=>o.code===job.code).move[0];
const radius=-rim.grip[0],arc=rim.from-rim.to,body=wheel.pieces.length&&rim.body+'@'+job.code;
eq([body,job.room,job.x,job.y,job.secs,job.loud,rim.axis,rim.grip,arc,hub.x,hub.y,hub.z],
  ['valve_wheel@J4','storage',16.4,.9,6,true,'z',[-.146,0,0],120,16.4,1.25,.39]);
eq([hz,per,XR.stick.dead,XR.stick.walkAt,XR.turn.smooth,rules.player.sneak,rules.player.run],
  [60,15,.15,.7,90,1,4]);
const mix=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v));
const point=a=>a.map(x=>f(x)||0);
export const paths=['sneak','dash','still','reverse','open','retake'];
// Independently routed H15 to J4 study from Night. Start at the map's
// exit with the rig facing east. Sneak along the 0.10 m grid, then turn
// north. These are durations, not new player coordinates. Keep the short
// legs round the three corners and the first two collinear legs separate.
const corners=[[321,0,-1],[3,-1,0],[528,-1,0],[6,0,-1],[12,-1,0],[12,0,-1],[6,-1,0],
  [186,0,-1],[384,-1,0],[6,0,1],[12,-1,0],[12,0,1],[6,-1,0],[522,0,1],[162,-1,0],
  [6,0,1],[12,-1,0],[12,0,1],[6,-1,0],[240,0,1],[516,-1,0]];
const nlerp=(a,b,t)=>{
  const q=mix(a,b,t),length=Math.hypot(...q);assert(length>0);
  return point(q.map(x=>x/length));
};
export function onward(hand,kind='sneak',{path='hall',delay=0,lit=path==='hall',quiet=false}={}){
  assert(paths.includes(kind));
  assert(['hall','corners'].includes(path)&&Number.isSafeInteger(delay)&&delay>=0);
  assert(path==='hall'||kind!=='dash');
  const p=tape(hand,2535),{rows,timeline,labels}=p,prefix=rows.length;
  const start=rows.at(-1),normal=rows[timeline.find(t=>t.label==='leave').i];
  const base=path==='hall'?start:normal;
  const side=hand==='left'?-1:1,other=p.query.xrlight;
  const offset=gripOffset(hand);
  const rest=base[hand].pos.map((x,i)=>x+offset[i]);
  eq([labels['outside-again'],base[hand].rot,base.left.buttons,base.right.buttons],
     [3860,[0,0,0,1],Array(7).fill(0),Array(7).fill(0)]);
  let k=timeline.at(-1).k;
  function send(n,label='',{axes=[0,0],turn=0,click=false,light=false,tablet=false,
    hold=false,grip=rest,pitch=0,pose=null}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(labels,label)));
    while(n){
      const count=Math.min(n,hz),q=structuredClone(pose??base);
      q.n=count;q.left.axes.splice(2,2,...point(axes));q.right.axes[2]=f(turn);
      q.left.buttons[3]=+click;q[other].buttons[0]=+light;
      q[hand].buttons[1]=+hold;q[hand].buttons[4]=+tablet;
      if(!pose){
        q[hand].pos=point(grip.map((v,i)=>v-offset[i]));
        q.head.splice(3,4,...point([Math.sin(pitch*rad/2),0,0,Math.cos(pitch*rad/2)]));
      }
      n-=count;k+=count;timeline.push({i:rows.length,k,label:n?'':label});rows.push(q);
    }
    if(label)labels[label]=k;
  }
  const done=()=>{
    eq(hash(rows.slice(0,prefix)),p.commands);
    return {...p,kind,path,delay,lit,quiet,prefix,tree:p.commands,commands:hash(rows)};
  };
  if(path==='hall'){
    // Face east after H15. Clear the column, turn north, then use
    // forward and strafe through D11, D2 and west of the crate.
    send(1,lit?'relight':'leave-dark',{light:lit});send(per,'check-hall');
    if(delay)send(delay,'wait-outside');
    send(306,'east',{axes:[0,-.5]});
    send(hz,'face-north',{turn:-1});
    if(kind==='dash'){
      // The same 12.8 m request; a new stick click at full deflection.
      send(1,'accelerate',{axes:[0,-1],click:true});
      send(191,'north-aisle',{axes:[0,-1]});
    }else send(768,'north-aisle',{axes:[0,-.5]});
    send(1,'release-stick');
    for(const [n,axes,label] of [[240,[.5,0],'great-door'],[240,[0,-.5],'service'],
      [540,[-.5,0],'storage-door'],[144,[0,-.5],'storage'],[120,[-.5,0],'by-racks'],
      [240,[0,-.5],'west-of-crate'],[156,[-.5,0],'pipe-aisle'],[258,[0,-.5],'valve']])
      send(n,label,{axes});
  }else{
    for(let i=1;i<=5;i++){
      const pose=structuredClone(normal),t=i/5;
      for(const h of hands){
        pose[h].pos=point(mix(start[h].pos,normal[h].pos,t));
        pose[h].rot=nlerp(start[h].rot,normal[h].rot,t);
      }
      pose.head.splice(3,4,...nlerp(start.head.slice(3),normal.head.slice(3),t));
      send(3,'settle'+i,{pose,light:i===1&&lit});
    }
    if(delay)send(delay,'wait-outside');
    for(const [i,[n,x,z]] of corners.entries())send(n,'leg'+(i+1),{axes:[x*.5,z*.5]});
    send(6,'r-stop');send(hz,'valve',{turn:-1});
    eq(k,6911+delay);
  }
  if(quiet){
    send(10*hz,'quiet-at-rim');const out=done();
    if(path==='corners'&&hand==='left'&&!lit&&!delay)
      eq(out.commands,'a5f5509b01a0b431deaacda78a5862ad37123990a62458e6dee9114040cc4a4f');
    return out;
  }
  // A tracked pose in local space, 51 or 56 cm ahead of the standing
  // player. Start on the near side of the wheel for each glove. In
  // BOTH cases turn clockwise from the player's point of view.
  const aim=degrees=>{
    const a=(side*90+degrees)*rad;
    const dx=path==='corners'?.05:0;
    return [radius*Math.sin(a)+dx,hub.y+radius*Math.cos(a),hub.z-job.y-dx];
  };
  const down=-35,at=(a,hold=true)=>({grip:aim(a),pitch:down,hold});
  for(let j=1;j<=6;j++)send(5,j===6?'on-rim':'',{pitch:down*j/6,grip:mix(rest,aim(0),j/6)});
  send(per,'ready-hand',at(0,false));
  send(1,'take-rim',at(0,kind!=='open'));
  const last=job.secs*hz/per;
  for(let j=1;j<=last;j++){
    const a=(kind==='reverse'?-1:kind==='still'?0:1)*arc*j/last;
    send(per,j===last?'end-turn':j===last/2?'half-turn-wheel':'',at(a,kind!=='open'));
    if(kind==='retake'&&j===last/2){
      send(hz,'open-hand',at(a,false));
      send(1,'retake-rim',at(a));
      send(hz,'hold-rim',at(a));
    }
  }
  const end=kind==='reverse'?-arc:kind==='still'?0:arc;
  send(per*2,'settled',at(end,kind!=='open'));send(1,'off-rim',at(end,false));
  for(let j=1;j<=6;j++)send(5,j===6?'withdraw':'',{pitch:down*(1-j/6),grip:mix(aim(end),rest,j/6)});
  send(1,'check-jobs',{tablet:true});send(hz,'after-wheel');
  send(1,'put-away',{tablet:true});send(hz,'still-at-wheel');
  // Look back into Storage and hold still instead of moving toward
  // the Listener. The rules and all room sounds continue to run.
  send(2*hz,'look-south',{turn:1});send(18*hz,'wait');
  return done();
}

// The ordinary replay loads the loose glass models. Load these again
// WITH the room's actual wheel: loadProps replaces the prop registry.
// No network, texture decoder or rendered frames in this Node check.
export async function apparatus({api}){
  const {valve_wheel,shatter,shatter_broken}=props,index={valve_wheel,shatter,shatter_broken};
  const origin='https://fixture.invalid/',files=new Map(Object.values(index).map(v=>[origin+v.file,v]));
  const {fetch,ProgressEvent}=globalThis,tex=T.TextureLoader.prototype,load=tex.loadAsync;
  let models;
  try{
    globalThis.fetch=async req=>{
      const m=files.get(req.url);assert(m,req.url);files.delete(req.url);
      const b=read('public/'+m.file);eq([b.length,sha(b)],[m.bytes,m.sha256]);
      return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o,{type});}};
    tex.loadAsync=async()=>new T.Texture();
    models=await api.loadProps(index,origin);eq([files.size,models.standIns],[0,[]]);
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;tex.loadAsync=load;}
  const model=api.propBody(body);eq(model.children[0].geometry.index.count,6*wheel.quads);
  let fresh=true;
  return plan=>{
    assert(fresh,'Load a fresh wheel for each visit');fresh=false;
    const log=[];
    const wrapped={...api,makeFix(args){
      const {game,scene}=args;scene.add(models.group);
      const fix=api.makeFix(args);
      return {...fix,frame(options){
        fix.frame(options);
        const b=game.body.state;
        if(b.steps<3860)return;
        const p=fix.state().pieces.J4,n=game.session.night,j=n.jobs.find(j=>j.code==='J4');
        assert(j&&p.real&&p.adopted&&!p.drawn&&model.parent===models.group);
        const g=game.things.grips().find(v=>v.code==='J4');
        eq([g.body,p.sweep],[body,arc]);
        assert(Math.abs(p.r-radius)<1e-12&&Math.hypot(p.centre[0]-hub.x,p.centre[1]-hub.y,p.centre[2]-hub.z)<1e-12);
        assert(Math.hypot(p.axis[0],p.axis[1],p.axis[2]-1)<1e-12);
        assert(Math.abs(model.rotation.z/rad-g.value)<1e-6&&Math.abs(p.angle+g.value)<1e-6);
        log.push({k:b.steps,t:n.t,focus:b.focus?.o?.code??null,job:j.fixedAt,worked:j.prog,
          request:p.use,angle:p.angle+arc,free:p.left,light:p.right,lag:p.lag,
          wet:[...(n.F.water??[])],at:p.tookAt,let:p.letAt});
      }};
    }};
    const out=run(wrapped,plan);
    return {...out,log};
  };
}
export function findings(v){
  const {summary:s,plan:p,frames,events,log,beats}=v;
  const after=beats.filter(b=>b.step>3860);
  const value=({k,t,x,z,yaw,pace,focus,prompt,torch,tablet})=>({k,t,x,z,yaw,pace,focus,prompt,torch,tablet});
  const marks=Object.fromEntries(frames.filter(a=>a.k>=3860&&a.label).map(a=>[a.label,value(a)]));
  const repairs=after.filter(b=>b.sounds.some(e=>e.what==='fixing'&&e.job==='J4'));
  const trouble=after.filter(b=>b.mode==='hunt');
  const near=after.reduce((a,b)=>a.dist<=b.dist?a:b);
  const pick=b=>b&&[b.t,b.mode,b.dist,b.heard,b.guard,b.at];
  const hand=log.filter(r=>r.free.held),first=log.find(r=>r.focus==='J4');
  const span=arr=>arr.length?[arr.length,arr[0].t,arr.at(-1).t]:null;
  return {hand:p.hand,kind:p.kind,path:p.path,lit:p.lit,delay:p.delay,quiet:p.quiet,
    tree:p.tree,commands:p.commands,steps:s.steps,at:s.t,
    body:s.body,rules:s.rules,wheel:hash(log),result:s.result,events:events.filter(e=>e.step>3860),
    marks,first,hold:span(hand),clockwise:hand.length?Math.max(...hand.map(r=>r.free.travel)):null,
    repaired:log.at(-1).job,work:log.at(-1).worked,mechanism:log.at(-1).angle,
    fixing:span(repairs),pursuit:span(trouble),nearest:pick(near)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand='both',...kinds]=process.argv.slice(2),fixture=await engine();
  const path=process.env.PIPE_PATH??'hall',delay=Number(process.env.PIPE_DELAY??0);
  const lit=process.env.PIPE_LIGHT?process.env.PIPE_LIGHT==='on':path==='hall';
  for(const kind of kinds.length?kinds:['sneak'])for(const h of hand==='both'?hands:[hand]){
    const play=await apparatus(fixture);
    const quiet=kind==='quiet',v=play(onward(h,quiet?'sneak':kind,{path,delay,lit,quiet}));
    console.log(JSON.stringify(findings(v)));
  }
}
