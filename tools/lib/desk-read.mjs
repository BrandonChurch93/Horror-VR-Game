// H22 invitation after leaving. Default: do not issue a disjointness
// receipt if the desk is behind the lettering. Witness: save the measured
// contact on the accepted package, without declaring the prompt unreadable.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4,Color} from 'three';
import {digest,sha} from './locker-night.mjs';
import {stickReturn} from './comfort-release.mjs';
import {hands,local,receipt} from './inset-saved.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {gl} from './xr-edge-pair.mjs';
import {loadNight,near,other} from './xr-shelter-stick.mjs';
import {same} from './curtain-actions.mjs';
import {at} from './escape-pair.mjs';
import {audit} from './escape-audit.mjs';
import {planExit} from './escape-live.mjs';
import {saved,office,planDesk} from './desk-live.mjs';
import {measureDesk,deskFace,canvas,level} from './desk-pixels.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,step=526;
const trace=v=>v.trace.map(({render,near,...t})=>t);
const picture=({render,frame,...rest})=>rest;
const held=({serial,...rest})=>digest(rest);
const toXYZ=v=>[v.x,v.y,v.z];
function check(lab,v,plan,old){
  const {hand}=plan.test,end=v.trace.at(-1),f=v.views[0],t=end.render,d=f.render;
  const {prompt:spec}=lab.api.XR.words,label=hand==='left'?'Left':'Right';
  const message=label+' grip on the edge, pulled open: hide in here (Office locker)';
  eq([v.plan,v.key,v.test,v.query,v.identity,v.eye],[digest(plan),plan.key,plan.test,plan.query,lab.identity,eye]);
  for(const k of ['identity','eye','test','query','start','iwer','offset','finish','served','margin','bad','errors'])
    eq(v[k],old[k],k);
  eq([v.served,v.start.first.seed,v.start.hand,v.start.source,v.start.eyes,v.start.first.player.room],
    [stickReturn.js,1,other(hand),'VR sticks and hands',2,'office']);
  const keys=x=>x.requests.map(a=>digest(a)).sort();eq(keys(v),keys(old),'package requests');
  for(const a of v.requests){
    const part=lab.m.pkg.files.get(a.key);assert(part);
    eq([a.method,a.rejected,a.status,a.hash,a.n,a.type],['GET',null,200,part.hash,part.b.length,part.type]);
  }
  eq(v.requests.filter(a=>a.key==='rooms/office.glb').map(a=>a.hash),[office]);
  eq(v.trace.length,plan.commands.length);eq(v.trace.filter(q=>q.render).map(q=>q.step),[step]);
  eq(digest(trace(v)),digest(trace(old)),'recorded walk changed');
  eq(v.trace.filter(q=>q.use).map(q=>[q.step,q.last.step,q.last.mode]),[[307,306,'in'],[442,441,'out']]);
  eq(v.trace.filter((q,j)=>j&&q.phase!==v.trace[j-1].phase).map(q=>[q.step,q.phase]),
    [[316,'entering'],[391,'hidden'],[451,'exiting'],[496,'free']]);
  for(const [s,mm,signal] of [[306,199,false],[307,200,true],[441,149,false],[442,150,true]]){
    const q=at(v.trace,s);eq([Math.round(q.edge.d*1000),q.use],[mm,signal]);
  }
  const start=at(v.trace,496);
  eq([start.phase,start.shell,start.cut,start.pulses],['free',false,17/18,2]);
  eq([end.label,end.step,end.phase,end.room,end.torch,end.cut,end.shell,end.code,end.grab,end.trigger,end.pulses],
    ['out-settle',step,'free','office',false,0,false,null,false,false,2]);
  eq([end.focus.kind,end.focus.i,end.edge.code,end.edge.mode,end.edge.held,end.edge.open,end.gloves],
    ['hide',lab.m.data.map.hides.findIndex(h=>h.code==='H22'),'H22','in',false,true,'on']);
  eq(v.views.length,1);eq(picture(f),picture(at(old.views,step)),'not the archived picture');
  eq([f.step,f.label,f.rig,f.frame,d.asked,d.head],[end.step,end.label,end.rig,d.serial,step,f.head]);
  assert(d.serial>t.serial&&t.serial>0);eq(held(t),held(d),'step vs held photograph');
  eq([d.cut,d.tablet,d.shown,d.light,d.device],[0,false,false,other(hand),at(old.views,441).render.device]);
  const {words:w,head:h}=d,p=w.at.prompt;
  eq([w.promptLines,w.prompt,end.prompt,f.prompt,w.screen,w.at.screen],[[message],message,message,message,null,null]);
  eq(d.rows.map(q=>q.text),[label+' grip on the edge, pulled','open: hide in here (Office locker)']);
  eq([p.fits,p.wall,p.wide,p.high],[true,null,spec.width,spec.height]);
  eq(d.board.slice(0,4),[spec.width,spec.height,1024,256]);
  assert(p.small>0&&p.small<=1);
  same(toXYZ(h),[end.x,end.eye,end.z]);near(h.pitch,-20,1e-4);near(h.roll,0);near(h.yaw,0);near(h.eyesApart,.063);
  same(toXYZ(p),[h.x,h.y+spec.up,h.z-spec.far]);near(Math.sin(p.yaw),0);near(Math.cos(p.yaw),1);
  eq([d.draws.length,d.pairs.length],[4,2]);
  for(const i of [0,1]){
    const group=d.draws.filter(z=>z.eye===i);eq(group.length,2);
    const [unlit,text]=group;
    const camera=new Matrix4().makeRotationX(h.pitch*rad).setPosition(h.x+(i-.5)*h.eyesApart,h.y,h.z);
    same(new Matrix4().fromArray(text.view).invert().toArray(),camera.toArray(),2e-6);
    same(text.projection,new Matrix4().makePerspective(-.05,.05,.05,-.05,.05,140).toArray(),1e-6);
    same(text.matrix,new Matrix4().makeRotationY(p.yaw).setPosition(...toXYZ(p)).toArray());
    same(unlit.quad.colors[0],new Color('#bfe3ff').multiplyScalar(.5).toArray());
  }
}

function negatives(lab,v,p,old,rgb,ink,face,readings){
  const end=x=>x.trace.at(-1),photo=x=>x.views[0],draw=x=>photo(x).render;
  const edits={
    plan:x=>x.plan='other',seed:x=>x.query.seed++,walk:x=>x.trace[1].x+=.1,
    regrip:x=>x.trace.find(t=>t.label==='recatch').grab=false,
    early:x=>at(x.trace,441).use=true,repeat:x=>at(x.trace,445).use=true,
    fade:x=>end(x).cut=17/18,transition:x=>photo(x).step=496,torch:x=>end(x).torch=true,
    light:x=>draw(x).light=p.test.hand,tablet:x=>draw(x).shown=true,
    asset:x=>x.requests.find(k=>k.key==='rooms/office.glb').hash='other',
    hand:x=>draw(x).rows[0].text='Wrong grip',held:x=>end(x).render.pairs[1].after=0,
    pixels:x=>photo(x).rgb='wrong',head:x=>photo(x).head.pitch=0
  };
  for(const [name,edit] of Object.entries(edits)){
    const x=structuredClone(v);edit(x);assert.throws(()=>check(lab,x,p,old),assert.AssertionError,name);
  }
  const separate={
    eye:d=>d.pairs.reverse(),camera:d=>d.draws[0].view[12]+=.03,
    panel:d=>d.draws.find(k=>k.quad).quad.points[0][0]+=.01,
    span:d=>d.draws.find(k=>k.quad).quad.at=-1,
    missing:d=>d.pairs[0].light=d.pairs[0].light.slice(8),
    patch:d=>{const a=Buffer.from(d.pairs[0].patch,'base64');a[4]^=1;d.pairs[0].patch=a.toString('base64');}
  };
  for(const [name,edit] of Object.entries(separate)){
    const d=structuredClone(draw(v));edit(d);
    assert.throws(()=>[0,1].map(i=>measureDesk(rgb,d,i,ink,face)),assert.AssertionError,name);
  }
  // Keep the same projected strip and all the same letters. Removing
  // just the desk's contribution, or replacing it before the text, must
  // eliminate contact. This edits a copy of the data, not the game.
  for(const i of [0,1])for(const unchanged of [true,false]){
    const d=structuredClone(draw(v)),pair=d.pairs[i],a=Buffer.from(pair.light,'base64');
    const patch=Buffer.from(pair.patch,'base64');
    for(let j=0;j<a.length;j+=6){
      if(unchanged)a.copy(a,j,j+3,j+6);
      else a.writeUIntBE(patch.readUIntBE(j+3,3)^1,j+3,3);
    }
    pair.light=a.toString('base64');
    const t=measureDesk(rgb,d,i,ink,face).record;
    eq([t.inside,t.all,t.contact],[readings[i].inside,readings[i].all,0]);
  }
  return [...Object.keys(edits),...Object.keys(separate),'no draw L','no draw R','overdraw L','overdraw R'];
}

export async function inspect(dir,walk,archive,root,only=null){
  local(root,archive);const lab=await loadNight(dir,walk,stickReturn);
  try{
    const records=[],face=deskFace(lab.m.pkg.files.get('rooms/office.glb').b);
    for(const hand of only?[only]:hands){
      const prior=planExit(lab,hand),p=planDesk(lab,hand),folder=join(root,p.key);
      eq({...p,key:prior.key,shots:prior.shots,watch:prior.watch},prior);
      const previous=await audit(lab,archive,hand,false),old=previous.v;
      eq(previous.record.visit,saved[hand]);
      eq(readdirSync(folder).sort(),['out-settle.png','visit.json']);
      const bytes=read(join(folder,'visit.json')),v=JSON.parse(bytes);
      check(lab,v,p,old);
      const f=v.views[0],d=f.render,b=read(join(folder,f.label+'.png'));eq(sha(b),f.stored);
      const {data:rgb,info}=await sharp(b,{limitInputPixels:2*eye*eye,failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels,sha(rgb)],[2*eye,eye,3,f.rgb]);
      eq([0,1].map(i=>gl(rgb,eye,i)),f.gl);assert(rgb.equals(previous.images.get(step)));
      assert(b.equals(read(join(archive,prior.key,'out-settle.png'))));
      const ink=await canvas(d),eyes=[0,1].map(i=>measureDesk(rgb,d,i,ink,face).record);
      const negative=negatives(lab,v,p,old,rgb,ink,face,eyes);
      records.push({hand,light:d.light,device:d.device,visit:sha(bytes),previousVisit:saved[hand],
        plan:v.plan,previousPlan:old.plan,input:digest(p.commands),route:digest(trace(v)),previous:digest(trace(old)),
        commands:p.commands.length,requests:v.requests.length,step,frame:f.frame,previousFrame:at(old.views,step).frame,
        photo:f.rgb,stored:f.stored,prompt:d.words.at.prompt,texture:ink.tex,eyes,negative});
    }
    if(!only){
      const [a,b]=records;eq(a.device,b.device);eq(a.prompt,b.prompt);
      assert(a.input!==b.input&&a.photo!==b.photo&&a.texture.rgba!==b.texture.rgba);
      for(const i of [0,1])eq(a.eyes[i].desk,b.eyes[i].desk);
    }
    return {current:stickReturn.game,walk:lab.identity.walk,office,face,fill:'e9e5d8',fillLevel:level(0xe9e5d8),records};
  }finally{await lab.close();}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,archive,root,mode,out,flag,...rest]=process.argv.slice(2);
  eq(rest,[]);local(out);assert(['write','read'].includes(mode));assert(!flag||flag==='--witness');
  const report=await inspect(dir,walk,archive,root),views=report.records.flatMap(r=>r.eyes);
  for(const r of report.records){
    console.log('H22',r.hand,r.visit,r.commands,r.requests,r.negative.length,'negative checks');
    for(const e of r.eyes)console.log('H22',r.hand,e.i,e.all,e.contact,e.warm,e.dark,e.boundary,e.before,e.level,
      e.bands.map(b=>b.words.map(w=>w.word+':'+w.contact).join(' ')).join(' / '));
  }
  if(flag){
    assert(views.every(e=>e.bands[0].contact===0&&e.bands[1].warm>0&&e.bands[1].dark>0));
    assert(views.every(e=>e.bands[1].words.slice(-2).every(w=>w.fillCentre>0&&w.blackCentre>0)));
    receipt(mode,out,report,'H22 desk contact only; not a readability verdict');
  }else if(views.some(e=>e.contact||e.boundary)){
    console.error('R463: desk and prompt are not separated. No pass written.');process.exitCode=2;
  }else receipt(mode,out,report,'H22 clear of the desk on this route only');
}
