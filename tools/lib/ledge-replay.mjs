// R728. Replay the recorded inputs through the installed makeWords.
// This is a placement test, not a new headset run. Test text metrics
// never supply the ink: all ink measurements come from recorded RGB.
// node tools/lib/ledge-replay.mjs [RUN [R727_RECORD]]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Scene,Vector3} from 'three';
import sharp from 'sharp';
import {makeWords} from '../../src/xr/words.js';
import {XR} from '../../src/xr/numbers.js';
import {sha,hash} from './listener-walk.mjs';
import {candidate,prove} from './ledge-install.mjs';
import {current} from './ledge-build.mjs';
import {poses} from './ledge-live.mjs';
import {load,coverage} from './ledge-check.mjs';

const eq=assert.deepStrictEqual,rad=x=>x*Math.PI/180;
const recordSha='0932e75b59a4ce082891dde95b95aa4b7498928688246789408c58616a6f74d4';
const tests='a2bfdb7eedf3f9f3759848a7a62aeb88464be003b90fb3bdfb313aa50526fee3';
const tape='78175a3c084416898a2b8f37a993d37c0ede89ed4ea900d3bd096ed02cf00a16';

// Use metres for position and radians for angle. The rig may unwrap
// yaw when turning: compare directions, not the number of revolutions.
function match(board,saved){
  const {x,y,z,yaw,wall,wide,high}=board;
  eq([wall,wide,high],[saved.wall,saved.wide,saved.high]);
  const delta=yaw-saved.yaw;
  const angle=Math.abs(Math.atan2(Math.sin(delta),Math.cos(delta)));
  const metres=Math.hypot(x-saved.x,y-saved.y,z-saved.z);
  assert(angle<1e-8&&metres<1e-8,JSON.stringify({metres,angle,board,saved}));
  return {metres,angle};
}
function board(){
  const scene=new Scene();
  assert(!('document' in globalThis),'node only');
  const g={measureText:s=>({width:11*s.length}),fillText(){},strokeText(){},clearRect(){}};
  globalThis.document={createElement:k=>{
    eq(k,'canvas');return {getContext:kind=>{eq(kind,'2d');return g;}};
  }};
  try{return makeWords({scene});}finally{delete globalThis.document;}
}
function lens(eyes,check,force=false){
  eq(eyes.length,2);
  const cameras=eyes.map(c=>({view:new Matrix4().fromArray(c.view).invert(),
    projection:new Matrix4().fromArray(c.proj)}));
  return {whole(points,limit){
    eq([points.length,limit],[4,XR.words.aisle.inside]);check.calls++;
    const inside=cameras.map(({view,projection},i)=>{
      const corners=points.map(x=>{
        const p=new Vector3().fromArray(x).applyMatrix4(view);
        assert(p.z<0);p.applyMatrix4(projection);
        const far=Math.max(Math.abs(p.x),Math.abs(p.y));assert(Number.isFinite(far));
        check.worst[i]=Math.max(check.worst[i],far);check.corners++;
        return far<=limit;
      });
      return corners.every(Boolean)&&!(force&&i===1);
    });
    return inside.every(Boolean);
  }};
}
const tally=()=>({calls:0,corners:0,worst:[0,0]});
export function placement(visit,previous,analysis){
  const line=board(),ordinary=board(),refusal=board(),check=tally(),blocked=tally();
  const raw=JSON.parse(read('data/map.json')).hides[16];
  const {code,x,y:z,ex,ey:ez}=raw,spot={code,x,z,ex,ez};eq(code,'H17');
  const rows=visit.observations.filter(({s})=>poses.includes(s.step));
  eq(rows.map(o=>o.s.step),poses);eq(poses.length,20);
  const out=[];
  let first=null,old=null;
  for(const {r,s} of rows){
    const {game:g,head:h}=r,k=g.steps;
    const prior=previous.v.log[s.index];
    eq([r.i,r.phase,g.phase,g.tablet,g.holding,g.focus,r.prompt,r.lines],
      [s.index,'night','free',false,-1,{kind:'hide',i:16},g.prompt,[g.prompt]]);
    eq([g.steps,g,prior.head,h.x,h.z],[s.step,prior.game,h,g.shownX,g.shownZ]);
    // In this recording the guard is upright and centred on the rig.
    // body.state.hx/hz follow the completed step. Only drawing interpolates
    // the rig (shownX/Z); on the retreat it trails by one body step.
    // b.eye uses the tracked headset height, not the nominal guard height.
    eq([r.rig.x,r.rig.z,r.rig.y,g.crouch],[h.x,h.z,0,false]);
    const f={head:[g.x,h.y,g.z],yaw:rad(g.yaw),pitch:rad(g.pitch),screen:null,
      prompt:{lines:[{text:g.prompt}]},about:code,at:code};
    const eyes=s.draw.eyes;
    const input={...f,aisle:{view:lens(eyes,check),spot}};
    const rejected={...f,aisle:{view:lens(eyes,blocked,k===39002),spot}};
    line.frame(input);ordinary.frame(f);refusal.frame(rejected);
    eq(line.state.prompt,g.prompt);eq(line.state,ordinary.state);eq(line.state,refusal.state);
    const got=line.where().prompt;
    const errors=match(got,r.board);
    const original=match(ordinary.where().prompt,prior.board);
    // A simulated refusal by the right eye at a re-seat must retire
    // the lowered placement. No flickering between heights thereafter.
    match(refusal.where().prompt,k<39002?r.board:prior.board);
    assert(got.y<ordinary.where().prompt.y);
    if(first===null){first={...f,aisle:{spot,view:lens(eyes,tally())}};old=r.board;}
    const pull=analysis.pull.find(p=>p.k===k);
    if(pull){
      eq([r.cur.held,r.controls.left.buttons[1],r.controls.right.buttons[1],r.pulses,!!r.intent.use],
        [true,1,0,pull.pulse,pull.use]);
      eq(+(1000*r.edge.d).toFixed(6),pull.mm);
    }
    out.push({k,errors,original,drop:ordinary.where().prompt.y-got.y});
  }
  eq([check.calls,check.corners],[poses.length,8*poses.length]);
  eq(blocked.calls,poses.indexOf(39002)+1);
  refusal.frame({...first,prompt:null,aisle:null,about:null,at:null});
  eq(refusal.where().prompt,null);
  refusal.frame(first);match(refusal.where().prompt,old);
  const results=out.flatMap(q=>[q.errors,q.original]);
  return {offers:out.length,check,depths:out.map(o=>o.drop),
    maxMetres:Math.max(...results.map(o=>o.metres)),maxRadians:Math.max(...results.map(o=>o.angle)),
    simulatedRefusal:{step:39002,eye:'right',checked:out.length-poses.indexOf(39002),nextOffer:true},
    identity:hash(out)};
}
export async function audit(dir='out/work/ledge574',index='out/work/plates484/record.json',measure=true){
  const raw=read(index);eq(sha(raw),recordSha);
  const {analysis,store,renderer}=JSON.parse(raw);
  eq([hash(analysis),hash(store),analysis.trial,analysis.code],[tests,tape,tape,current.trial]);
  eq([sha(read(join(dir,'room.json.xz'))),sha(read(join(dir,'eyes.bin')))],[store.meta,store.rgb]);
  const b=await candidate(),installed=b.summary,proof=prove(b);b.site.clean();
  eq(proof.recorded,current.manifest);eq(proof.manifest,installed.manifest);
  const data=await load(dir),{prev,trial,hem}=data;
  eq([hash(prev.store),hash(trial.store),hash(hem.store)],[analysis.control,tape,analysis.earlier]);
  eq(trial.result.beam.v.summary,current);eq(trial.result.beam.v.card,renderer);
  assert(renderer.includes('SwiftShader'));
  const fresh=placement(trial.result.beam,prev.result.beam,analysis);
  console.log('Installed board',JSON.stringify(fresh));
  const sight=analysis.sight;
  if(measure){
    const replayed=await coverage(data);
    eq(hash(replayed),hash(sight));
    console.log('Rechecked eyes',hash(replayed));
  }
  eq(sight.result,{intact:true,noExtra:true,clear:true,pullClear:true});
  eq([sight.tests.stock.contacts.length,sight.tests.now.contacts.length,sight.tests.now.gaps],[11,0,[30,33]]);
  eq(analysis.pull.filter(p=>p.use).map(p=>[p.k,p.mm]),[[39028,200]]);
  eq([analysis.using.entry,analysis.using.inside],[39031,39121]);
  const seen=trial.result.beam.observations.find(q=>q.s.step===analysis.using.inside);
  const baseline=prev.result.beam.observations.find(q=>q.s.index===seen.s.index);
  eq([seen.r.game.phase,seen.r.player.hidden,seen.r.game.torch,sha(seen.b.live)],
    ['hidden','H17',false,sha(baseline.b.live)]);
  const evidence={installed,proof,tests,tape,recordSha,eyes:hash(sight),fresh,
    inside:sha(seen.b.live),renderer};
  console.log('Installed replay',hash(evidence),JSON.stringify(evidence));
  return {evidence,data,analysis};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);assert(process.argv.length<=4);
  await audit(...process.argv.slice(2));
}
