// R604. Measure what a tracked quarter turn changes. The ray is a
// prediction about ONE line, not a substitute for a rendered figure.
// node tools/lib/trolley-turn-check.mjs STRAIGHT TURNED
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate} from './passage-live.mjs';
import {load} from './trolley-pass-live.mjs';
import {follow,check} from './trolley-pass-check.mjs';
import {pictures} from './trolley-pass-eyes.mjs';
import {shell,measure} from './trolley-pass-pane.mjs';
import {angle} from './trolley-look.mjs';
import {inspect,marks,saved} from './trolley-turn-live.mjs';
const eq=assert.deepStrictEqual;
const brief=eyes=>eyes.map(({blocks,mean,passes,head,headSignal,pixels})=>
  ({blocks,mean,passes,head,headSignal,pixels}));
const at=(a,k)=>a.v.log[a.plan.timeline.find(t=>t.k===k).i];
const imageAt=(a,k)=>a.pix.views.find(q=>q.step===k);
const note='Left grip on the edge: get out';
const delta=(a,b)=>{const d=(a-b)*Math.PI/180;return Math.atan2(Math.sin(d),Math.cos(d))*180/Math.PI;};

// Check the displayed packet, not just the controller's intended angle.
// Keep the exit target in world space and the prompt on the wall, not
// head locked. An off-screen corner is a finding, not a dropped row.
export function exitWords(v){
  const rows=v.log.filter(r=>r.game.phase==='hidden'),first=rows[0],ranges=[],cut=[];
  let worst=0;
  for(const r of rows){
    const k=r.game.steps,c=r.cur,b=r.board;
    eq([r.hide.on,r.player.hidden,r.prompt,r.lines,r.pulses,c.code,c.kind,c.mode,c.held,c.spent],
       [true,'H9',note,[note],1,'H9','take','out',false,false],k+' exit');
    eq([r.head.x,r.head.y,r.head.z,r.rig,r.cur,r.hide,r.hand,r.drawn,r.edge],
       [32.3,1,10.55,first.rig,first.cur,first.hide,first.hand,first.drawn,first.edge],k+' anchored');
    eq([b.fits,r.inside.length,r.gloves,r.edgeShown,r.fit.leftShown,r.fit.rightShown],
       [true,2,'gloves',true,true,true],k+' grip');
    const err=Math.abs(delta(r.head.yaw,r.hide.look+angle(k)));
    assert(err<2e-5,k+' direction');worst=Math.max(worst,err);
    const last=ranges.at(-1);
    if(last?.wall===b.wall){last.end=k;last.displays++;}
    else ranges.push({wall:b.wall,start:k,end:k,displays:1});
    if(!r.inside.every(e=>e.whole))cut.push([k,r.inside.map(e=>e.whole)]);
  }
  eq(ranges.map(r=>r.wall),['front','left','front']);
  eq([first.game.steps,rows.at(-1).game.steps],[4878,6015]);
  assert(Math.abs(first.veil.cut-(1-3/18))<1e-12);
  return {through:rows.at(-1).t,hidden:rows.length,ranges,cut,rest:first.cur.rest,worst};
}

export async function assess(api,build,dir,mode){
  const a=mode==='pass'?load(dir,mode):saved(dir),{v,plan:p,visit,observations}=a;
  const net=network(v,build),reference=follow(api,p),proof=check(v,p,reference);
  const pix=await pictures(v,p,dir);
  const {timing,route,hand,cues}=proof;
  eq([timing.issued,timing.photos,timing.redraws,route.steps,route.rules,route.through,route.uses,
     route.seen,route.knows,hand.first,v.final.result,v.final.player.hidden],
     [p.rows.length,p.payload.marks.length,pix.summary.readings,6015,401,100,[[4792,'free']],
      [],null,4878,null,'H9']);
  eq([route.nearest.id,route.nearest.t,route.nearest.mode,cues.pursuit,cues.impact],['lamp',85.5,'patrol',[],[]]);
  eq(pix.summary.liveOnly,[]);eq(pix.views.map(q=>q.step),p.payload.marks);
  const exit=mode==='pass'?null:exitWords(v);
  const receipt={mode,visit,observations,manifest:v.summary.manifest,script:v.script,program:v.program,
    tape:v.commands,net,version:v.version,card:v.card,proof:hash(proof),calls:route.callbacks,
    roots:proof.locations.count,interactions:route.uses,events:route.events,fade:hand.fade,
    total:timing.issued,steps:route.steps,updates:route.rules,through:route.through,
    closest:route.nearest,misses:route.clipped,exit,images:pix.summary};
  return {...a,dir,pix,proof,receipt};
}

export function history(a,b){
  const {v:x}=a,{v:y}=b;
  for(const k of ['summary','script','version','card','iwer','query','eye','device','before','first',
    'beats','final','interruption','stop','locator'])eq(y[k],x[k],k+' differs');
  eq(a.proof.cues,b.proof.cues);eq(a.proof.hand,b.proof.hand);
  eq(a.plan.commands,b.plan.base);
  eq([x.log.length,y.log.length,x.beats.length],[150,326,401]);
  let matched=0;
  // Split packets may change n, absolute display number and start clock.
  // Compare the original packet ENDS by game step, not by array index.
  for(const {i,k,label} of a.plan.timeline){
    const j=i<=2?i:b.plan.timeline.find(t=>t.k===k).i;
    const r=x.log[i],s=y.log[j];
    eq(b.plan.timeline[j],{i:j,k,label});
    eq(s.clock-y.log[2].clock,r.clock-x.log[2].clock);
    eq([s.controls.left,s.controls.right,s.controls.head.slice(0,3)],
       [r.controls.left,r.controls.right,r.controls.head.slice(0,3)],'hands '+i);
    if(i<2)continue;
    for(const key of ['phase','t','rule','player','actors','figures','result','reports','hand','raw','held',
        'gloves','drawn','cur','edge','edgeShown','near','pulses','last','hide','rig','lines','prompt','veil'])
      eq(s[key],r[key],key+' at '+k);
    eq({...s.game,yaw:r.game.yaw},r.game,k+' body');
    assert(Math.abs(delta(s.head.yaw,r.head.yaw+angle(k)))<2e-5,k+' tracked yaw');
    matched++;
  }
  const common=[],same=[];
  for(const q of b.pix.views){
    const p=imageAt(a,q.step);if(!p)continue;
    eq(p.t,q.t);common.push(q.step);
    if(!angle(q.step)){
      eq(q.liveRGB,p.liveRGB,q.step+' front');eq(q.eyes,p.eyes);same.push(q.step);
    }
  }
  eq(same,[4792,4875,4878,4895,5298,6015]);
  return {matched,common,same,callbacks:hash(x.beats),end:hash(x.final)};
}

export function sight(a,b){
  const {mesh,panel}=shell();
  try{
    return inspect.map(k=>{
      const row=r=>r.proof.locations.marks.find(q=>q.step===k);
      const m=row(a),n=row(b),straight=at(a,k),r=at(b,k);
      const p=imageAt(a,k),q=imageAt(b,k),bare=b.pix.extra.find(x=>x.step===k);
      eq([m.location,m.ai,m.t,m.fromSpot],[n.location,n.ai,n.t,n.fromSpot]);
      eq([q.shown,q.drawn,q.black,bare.part,bare.t,r.board.wall,r.inside.map(e=>e.whole)],
         ['step-'+k,true,false,'shell',q.t,'left',[true,true]]);
      eq({...r.hide,look:panel.look},panel);
      const front=measure(mesh,straight,m.location,0),predicted=measure(mesh,straight,m.location,90);
      const actual=measure(mesh,r,n.location,0);
      for(const [i,u] of actual.entries()){
        assert(u.inLens&&!front[i].inLens);
        for(const key of ['level','floor','depth','ndc'])
          assert(Math.abs(predicted[i][key]-u[key])<2e-5,key+' '+k);
      }
      return {k,t:q.t,base:n.location,fromSpot:n.fromSpot,left:m.bearing,relative:n.bearing,
        front,actual,straight:brief(p.eyes),turned:brief(q.eyes),uncovered:brief(bare.eyes),
        pixelEffect:bare.change,origins:q.origins};
    });
  }finally{mesh.geometry.dispose();mesh.material.dispose();}
}

export async function compare(straight,turn){
  const stock=await candidate();
  try{
    const {api}=await engine();
    const a=await assess(api,stock,straight,'pass'),b=await assess(api,stock,turn,'turn');
    eq(b.pix.views.map(q=>q.step),marks);
    const shared=history(a,b),sights=sight(a,b);
    const changed=structuredClone(b.v.log);
    changed[b.plan.timeline.find(t=>t.k===5146).i].cur.handle[0]+=.001;
    assert.throws(()=>exitWords({log:changed}),/anchored/);
    const rows=b.v.beats.slice();rows[342]={...rows[342],sounds:[]};
    assert.throws(()=>history(a,{...b,v:{...b.v,beats:rows}}),/beats differs/);
    return {front:a.receipt,look:b.receipt,shared,sights};
  }finally{stock.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,4);const report=await compare(...process.argv.slice(2));
  for(const q of [report.front,report.look])console.log('Turn receipt',JSON.stringify(q));
  console.log('Shared walk',JSON.stringify(report.shared));
  for(const q of report.sights)console.log('Turned sight',JSON.stringify(q));
  console.log('Turn comparison',hash(report));
}
