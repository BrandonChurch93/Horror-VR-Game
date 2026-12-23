// R638. Two additional full, isolated visits. Use the observed R637
// packet reader, not a saved state or a synthetic scene. As before only
// unsampled canvas draws are omitted; the whole night and tablet run.
// node tools/lib/corner-views.mjs record ROOT PIN right|miss|statue OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler,Vector3} from 'three';
import {itinerary,seed} from './sentry-xr-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {plan} from './box-live.mjs';
import {hash,sha,per} from './listener-walk.mjs';
import {readPinned,recordPinned} from './between-live.mjs';
import {trial as stock,compile as baseline} from './shield-build.mjs';
const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0,j=JSON.stringify;

// Exchange hand functions without exchanging the two sticks. Translate
// the physical grip offsets in controller space, not the player's body.
function swap(a){
  const r=structuredClone(a);
  for(const [to,from] of [['left','right'],['right','left']]){
    const src=a[from],dst=r[to],q=new Quaternion(...src.rot);
    const delta=new Vector3(...shift(from)).sub(new Vector3(...shift(to))).applyQuaternion(q);
    dst.pos=src.pos.map((v,i)=>f(v+delta.getComponent(i)));dst.rot=src.rot.slice();
    for(const i of [0,1,4,5])dst.buttons[i]=src.buttons[i];
  }
  return r;
}
function right(miss){
  const a=plan('patrol'),marks=[],L={...a.labels},rows=a.rows.map(swap);
  // Turn at rest during the existing ten-second wait. The helmet comes
  // back to its original position and orientation before reaching out.
  for(const [i,[label,pitch,yaw]] of [
      ['level',0,0],['up',3,0],['corner',-31,-45],['side',-22,-90],
      ['past',-15,-135],['back',0,-180],['left',0,-110],['facing',0,-40],
      ['centre',0,0]].entries()){
    const t=a.timeline.find(q=>q.k===L.departing+60*(i+1));
    L[label]=t.k;
    rows[t.i].head=[...rows[3].head.slice(0,3),
      ...new Quaternion().setFromEuler(new Euler(pitch*Math.PI/180,yaw*Math.PI/180,0,'YXZ')).toArray().map(f)];
  }
  for(const k of ['door','pull','approaching','after','level','up','corner','side','back','heldShort','free','five'])
    marks.push(L[k]);
  // The outside handle is fixed in the room. The inside grip is on
  // the use-hand side. Preserve the negative control where the right
  // glove tries the left position, then let it reach across to its own.
  if(!miss)for(const {i,k} of a.timeline)if(k>L.waitInside){
    const q=rows[i].right;
    eq(q.rot,[0,0,0,1]);
    const scale=Math.min(1,(k-L.waitInside)/(L.reachOut-L.waitInside));
    const from=rows[a.timeline.find(t=>t.k===L.waitInside).i].right.pos[0];
    const final=-a.rows[i].left.pos[0]-shift('left')[0]-shift('right')[0];
    q.pos[0]=f(from+(final-from)*scale);
  }
  return {mode:'right',miss,seed:a.seed,query:{...a.query,xrlight:'left'},rows,timeline:a.timeline,labels:L,marks};
}
function statue(){
  const p=itinerary('dash'),L=p.labels;
  eq([p.rows.length,p.commands,seed],[914,'111450f1cacaf1847b8a64d0dd8048fa78fb945325269be33328a23bd2179313',19]);
  const marks=['door-h11','slit','lost-feed','slit-again','return-box','patrol-4','cross-box','close-box','last-h11'].map(k=>L[k]);
  return {mode:'statue',seed,query:p.query,rows:p.rows,timeline:p.timeline,labels:L,marks};
}
// The original GLB says doubleSided. The runtime replaces that material.
// Observe the actual object in the corrected right-hand test (both games).
// Leave the stored wrong-hand control and the longer Statue route intact.
function inspectHall(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set(),outputs=new Set();
  hub.addEventListener('observe',({detail:o})=>{
    if(o.isScene)scenes.add(o);
    if(o.isWebGLRenderer)outputs.add(o);
  });
  window.__oak=()=>{
    const group=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.getObjectByName('xr hide'));
    const active=[...outputs].filter(r=>r.xr?.isPresenting);
    if(group.length!==1||active.length!==1)throw Error('ambiguous game scene');
    const oak=group[0].getObjectByName('armour_wood'),eyes=active[0].xr.getCamera().cameras;
    if(!oak?.isMesh)throw Error('no Armour hall wood in the scene');
    const g=oak.geometry,p=g.getAttribute('position'),ix=g.index;
    // Keep local positions and the complete world matrix. Filter only by
    // the sentry box's exterior bounds in the original map, not normal.
    const faces=[];
    for(let i=0;i<(ix?.count??p.count);i+=3){
      const tri=[];
      for(let j=i;j<i+3;j++){
        const v=ix?ix.getX(j):j,x=p.getX(v),y=p.getY(v),z=p.getZ(v);
        if(x<.2999||x>1.5001||y<-.0001||y>2.4001||z<13.2999||z>14.5001)break;
        tri.push([x,y,z]);
      }
      if(tri.length===3)faces.push(tri);
    }
    return {name:oak.name,side:oak.material.side,material:oak.material.name,
      matrix:oak.matrixWorld.toArray(),faces,eyes:eyes.map(e=>e.matrixWorld.toArray().slice(12,15))};
  };
}
// For the Statue, keep a second image with only the actor absent, and
// require a byte-identical redraw. No move or time step during the pair.
async function figure({G,X,counter,s,r,check,eye}){
  const before=JSON.stringify(G.night()),live=s.frames[0];
  check(r.game.phase==='hidden'&&r.now.inside===10&&!r.game.torch,'not safely inside');
  async function image(mask){
    counter.begin(false);
    const [a,b]=await Promise.all([X.picture('image/png'),X.probe()]);
    const draws=counter.read(),t=a.state;
    for(const u of [t,b.state])check(u.game.steps===s.step&&u.step===r.clock&&
      u.views===2&&u.counts.pictures===t.counts.pictures&&u.way.pulses===r.pulses&&
      u.words.prompt===r.prompt&&u.game.phase===r.game.phase,'time moved');
    check(draws.canvas&&!draws.omit&&!draws.error&&!draws.skipped,'failed draw');
    return {mask,draws,frame:t.counts.pictures,gl:b.eyes,url:a.url};
  }
  const n=X.leaveOut(0,true);
  try{check(n>0,'no parts');s.frames.push(await image('statue'));}
  finally{check(X.leaveOut(0,false)===n,'lost parts');}
  const last=await image(0);s.parts=n;s.restored=last.frame;
  check(before===JSON.stringify(G.night())&&last.url===live.url&&
    JSON.stringify(last.gl)===JSON.stringify(live.gl),'failed to restore');
}
export function route(mode){
  assert(['statue','right','miss'].includes(mode));
  const p=mode==='statue'?statue():right(mode==='miss'),{rows,timeline,marks}=p;
  const ref=plan('patrol',true),steps=timeline.map(t=>t.k);
  const omit=timeline.filter(t=>t.i>=5&&!marks.includes(t.k)).map(t=>t.i);
  eq(steps.filter(k=>marks.includes(k)),marks);eq(rows.length,steps.length);
  const payload={rows,steps,marks,omit,seed:p.seed,study:mode==='statue'?marks.slice(-4):[],eye:640,after:[]};
  let code=ref.code;
  const change=(s,v)=>{eq(code.split(s).length,2,s.slice(0,80));code=code.replace(s,()=>v);};
  change(j(ref.payload),j(payload));
  change("t.settings.light==='right'","t.settings.light==="+j(p.query.xrlight));
  change("['thumbstick',3]","['thumbstick',3],[c===L?'x-button':'a-button',4],[c===L?'y-button':'b-button',5]");
  change('if(save)r.figure=G.screen().creatures?.[2];',
    'if(save){r.figure=G.screen().creatures?.['+(mode==='statue'?0:2)+'];r.corners=X.promptIn();}');
  if(mode==='right')change('r.corners=X.promptIn();','r.corners=X.promptIn();r.oak=window.__oak();');
  if(mode==='statue'){
    assert(code.endsWith(',null)'));code=code.slice(0,-6)+',('+figure+'))';
    change('trigger:m.knock,until:n.nmDone[m.i]','trigger:m.knock,until:n.nmDone[m.i],'+
      'statue:n.posOf(n.C[0]),jobs:n.jobs.map(x=>[x.code,x.done])');
  }
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain)\(/.test(code));
  new Function('return '+code);
  const observeScene=mode==='right'?'('+inspectHall+')();':null;
  if(observeScene)new Function(observeScene);
  return {...p,payload,code,commands:hash(rows),who:null,observeScene};
}
export function load(dir,p,pin){
  const q=readPinned(dir,p,pin),{v}=q;
  eq([v.summary,v.device,v.before.phase,v.first.seed,v.first.player.room],[pin,'Meta Quest 3','title',p.seed,'office']);
  eq(v.log.map(l=>l.controls),p.rows);eq(v.log.map(l=>l.k),p.payload.steps);
  eq(v.shots.map(s=>s.step),p.marks);eq(v.beats.length,Math.ceil(p.payload.steps.at(-1)/per));
  eq([v.final.phase,v.interruption],['night',null]);
  for(const [i,r] of v.log.entries()){
    eq([r.views,r.draws.error,r.draws.omit],[2,0,p.payload.omit.includes(i)]);
    if(r.draws.omit)eq(r.draws.canvas,0);
  }
  const get=k=>v.log.find(r=>r.k===p.labels[k]);
  if(p.miss){
    eq([p.commands,sha(p.code)],['9e5bbfcf1bb310ddf0fe7f06a7d1a6ebdccf19e16b2ca47f474f07a2cd8a649b',
      '381ca66f9900e9e7f3e085ae7ca417e7035a9663e66aa8fb2f61506a90917e0f']);
    for(const key of ['takeOut','heldShort','leave']){
      const l=get(key);eq([l.pulses,l.grip.held,l.game.phase,l.controls.right.buttons[1]],[1,false,'hidden',1]);
      assert(Math.abs(l.hand[0]-l.grip.rest[0]-.30)<1e-6);
    }
    eq(get('five').now.inside,10);
  }else if(p.mode==='right'){
    for(const [label,d,fire] of [['short',.199,0],['pull',.201,1],['heldShort',.149,1],['leave',.151,2]]){
      const r=get(label);eq([r.grip.code,r.grip.held,r.pulses,r.controls.right.buttons[1]],['H11',true,fire,1]);
      assert(Math.abs(r.grip.d-Math.min(d,r.grip.need))<.00001,label);
      assert(Math.abs(r.hand[2]-r.grip.rest[2]-d)<.00001,label+' wrist');
    }
    for(const key of ['after','level','up','corner','side','back'])eq(get(key).now.inside,10);
    eq(get('free').now.at,[.9,15.05]);eq(get('five').game.pace,'sneak');
    assert(Math.abs(get('five').game.x-5.9)<1e-6);
  }else{
    eq(get('last-h11').now.inside,10);eq(get('last-h11').now.t,542);
    for(const s of v.shots.slice(-4))assert(s.parts>0&&s.restored>s.frames[1].frame&&s.frames[1].mask==='statue');
  }
  console.log('Checked',p.mode,q.visit,v.log.length,v.beats.length,v.shots.length,v.final.phase);
  return q;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,receipt,mode,out,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan'){
    for(const key of ['right','miss','statue']){
      const p=route(key);console.log(key,p.commands,sha(p.code),p.marks,p.rows.length);
    }
  }else{
    const pin=JSON.parse(read(receipt)),p=route(mode);
    if(op==='record'){
      const build=pin.game===stock.game?baseline:(await import('./corner-build.mjs')).compile;
      const b=await build(root,pin.game);eq(b.summary,pin);await recordPinned(out,p,b,pin);
    }else eq(op,'read');
    load(out,p,pin);
  }
}
