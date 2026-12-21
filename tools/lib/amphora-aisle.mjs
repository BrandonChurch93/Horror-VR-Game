// R513. Rebuild the night owner's three failed approaches to Storage.
// Existing controls only: no search for a new solution or outside state.
// node tools/lib/amphora-aisle.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {hash,hz,nav,per,rules} from './listener-walk.mjs';
import {engine} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';
import {packet} from './sarcophagus-route.mjs';
import {continueFrom} from './amphora-after.mjs';

const eq=assert.deepEqual;
const cells=[164251,134232,92153,90921,68683,67449,62011,19968,5562];
const target=nav.jobs.find(x=>x.code==='J4');
const expected=[
  {pace:'walk',packets:1097,end:[18046,300.75,"free",-1,false],toJ4:22.79,
   plan:'89653ccf694d69c5a6831235e1781b44fa1c4d65bf0ae4b28d5cb0f6495972b9',
   track:'5fe8cb51984c0012ffaef2ceb7d31351f3388d63cd285045bb3592e694511481',
   inputs:'c987a3aaa02c093b3a1da572a3b8a8c655a672c102e1fefa6b2c6d63cb5c8805',
   rules:'294259b5123057f37327311157fbfb8984430517a898b8d1e347bf878c481e84'},
  {pace:'run',packets:1095,end:[17686,294.75,"free",-1,false],toJ4:27.803,
   plan:'c0892511ac285e9fd3ad16e7fee1ec8b1db2f9e101b2944868dafc44130fabed',
   track:'2036ebf9c74f7b8dea158d13d8ef6137fc6b3969f52e68f44cba622deb6fd9bf',
   inputs:'9e77cf192d9fda57ce73ef813e099aeb6bf6d7111c495e4639ed32a07c22dd69',
   rules:'c19aa4c322774041c69e19c5c77fb933cafd1132a44287799a07ad638b4e37f9'},
  {pace:'sneak',packets:1120,end:[18481,308,"free",-1,false],toJ4:24.699,
   plan:'d7f4470c062292183bf392dd39660ba506700968c67607c31ead736c411c1851',
   track:'c96a0da1ee363784667ad9ba7d7d6a0d276f6d17a0d034e04ecc8937ba70b65e',
   inputs:'03075e91c012b535de47cc661fb5876f89952e52568a730cdacfd63400e9ea10',
   rules:'de60b62f78263a05293cc656cb4410441b3955c54879f930d66e18c26d2d0eb9'}
];
const rotation=r=>new Euler().setFromQuaternion(new Quaternion(...r.head.slice(3)),'YXZ');

// Find the world yaw after entry and exit by observing the normal
// controller adapter. The head's yaw is in rig coordinates.
async function reference(){
  const p=continueFrom('push'),env=await engine();
  eq([hz,per,target.node,target.x,target.y],[60,15,60,16.4,.9]);
  eq([p.rows.length,p.commands],[1057,'539e8f0b6cd95a26f8c313c515851cd86039bb4e3710c891e96a3f54f1f49906']);
  let yaw;
  function makeWay(opts){
    const w=env.api.makeWay(opts);
    return {...w,step(body,...args){yaw=body.yaw;return w.step(body,...args);}};
  }
  const s=follow({...env,api:{...env.api,makeWay}},p.rows);
  eq(s.end,[17476,291.25,'free',-1,false]);
  const e=rotation(p.rows.at(-1)),offset=yaw-e.y;
  return {p,at:s.beats.at(-1).witness.guard,offset,pitch:e.x,frame:rotation(packet(0,e.x)).y,
    rules:hash(s.beats),ticks:s.beats.length};
}

// The supplied plans reduce to the same nine floor cells. Use the
// original arithmetic, even on legs which were never reached. Check
// the complete controller hash BEFORE passing anything to the game.
export function approaches({p,at,offset,pitch,frame}){
  return expected.map(({pace,packets,plan})=>{
    const suffix=[],stride=rules.player[pace]/hz;
    function send(state,n){
      while(n>0){
        const steps=Math.min(n,hz);
        suffix.push({...structuredClone(state),n:steps});n-=steps;
      }
    }
    let [x,z]=at;
    const angle=(a,b)=>Math.atan2(-(a-x),-(b-z));
    const turn=yaw=>packet(yaw-offset-frame,pitch);
    for(const i of cells){
      const a=(i%nav.NX+.5)*nav.res,b=(Math.floor(i/nav.NX)+.5)*nav.res;
      const yaw=angle(a,b),n=Math.round(Math.hypot(a-x,b-z)/stride);
      const row=turn(yaw);
      send(row,1);
      row.left.axes=[null,null,0,pace==='sneak'?-.5:-1];
      if(pace==='run'){send(row,1);row.left.buttons[3]=1;}
      send(row,n);
      for(let j=0;j<n;j++){x+=-Math.sin(yaw)*stride;z+=-Math.cos(yaw)*stride;}
    }
    send(turn(angle(target.x,target.y)),5*hz);
    const rows=[...p.rows,...suffix];
    eq([rows.length,hash(rows)],[packets,plan]);
    for(const r of suffix){
      eq(r.right.buttons,new Array(7).fill(0));
      eq(r.left.buttons.map((v,j)=>j===3&&pace==='run'?0:v),new Array(7).fill(0));
    }
    return {pace,rows,plan};
  });
}

export async function review(){
  const base=await reference(),report=[];
  for(const [i,{pace,rows,plan}] of approaches(base).entries()){
    const s=follow(await engine(),rows),q=expected[i];
    const segment=s.beats.slice(base.ticks),last=segment.at(-1);
    eq([s.commands,s.track,s.inputs,hash(s.beats),s.end],[plan,q.track,q.inputs,q.rules,q.end]);
    eq(hash(s.beats.slice(0,base.ticks)),base.rules);
    const news=segment.flatMap(b=>b.events.map(e=>[b.witness.t,e.type,e.job??e.who??e.hide??e.what??null]));
    const caught=pace==='run'?'listener':'statue';
    eq(news.at(-1),[q.end[1],'caught',caught]);
    eq([s.result.caughtBy,s.result.catchWhile,s.result.jobsFixed,s.result.faultsAtEnd],[caught,'travel',1,['J4']]);
    const distance=([x,z])=>Math.hypot(x-target.x,z-target.y);
    const min=Math.min(...segment.map(b=>distance(b.witness.guard)));
    const toJ4=+distance(last.witness.guard).toFixed(3);
    eq(toJ4,q.toJ4);assert(min>rules.hand.use);
    assert(segment.every(b=>b.input.hide<0&&b.input.fix<0&&b.input.bumps.length===0));
    const row={id:pace,plan,track:s.track,rules:hash(s.beats),inputs:s.inputs,end:s.end,news,toJ4};
    report.push(row);
    console.log('Aisle',JSON.stringify(row));
  }
  console.log('Routes',hash(report));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await review();
