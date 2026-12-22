// R575: independent checks run once per game. Pair those reports with
// the original inputs, the two eye buffers and the ordinary interactions.
// Usage: four visit paths (hold control/joined, drop control/joined), then
// their four receipts, both matrix receipts and both edge receipts.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,hz,rules} from './listener-walk.mjs';
import {control,joined,readVisit,tape} from './carry-shared-live.mjs';
import {unpack} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,num=x=>+x.toFixed(6);
const mm=(x,y)=>num(Math.hypot(...x.map((z,i)=>z-y[i]))*1000);
const range=a=>[Math.min(...a),Math.max(...a)];
const same=(x,y)=>eq(hash(x),hash(y));
const rev=[control,joined],kind=['hold','hold','drop','drop'];
function receipt(path,i){
  const lines=read(path,'utf8').trimEnd().split('\n');
  // A checkout stamp may precede the report, but is never the report.
  const field=i<4?'kind':i<6?'results':'raw';
  const json=lines.filter(q=>q.startsWith('{')&&Object.hasOwn(JSON.parse(q),field));eq(json.length,1);
  const o=JSON.parse(json[0]),id=hash(o);
  const line=i<4?'Shared visit '+id+' '+kind[i]+' '+o.negative:
    i<6?'Shared matrix '+id+' 79':'Shared edges '+id+' 32 20 2 27';
  assert(lines.includes(line),path);return o;
}
function matrix(a,b){
  eq([a.rev,b.rev,a.results.length,b.results.length],[...rev,79,79]);
  const rows=b.results;
  eq(new Set(rows.map(x=>x.name)).size,79);
  const points=[],turns=[],recover=[],released=[],jumps=[];
  let direct=0,throws=0,transitions=0,all=0;
  for(const [i,q] of rows.entries()){
    const p=a.results[i],name=q.name,[hand,height,lost,test]=name.split('/');
    for(const f of ['name','steps','actions','hands','body'])eq(q[f],p[f],name+' / '+f);
    eq(p.carried,0);assert(q.carried>0);all+=q.carried;
    if(!test){
      const {carried,...x}=q;
      if(name==='tins'){
        eq({...p,carried,fromNew:0},q);
        eq([x.taken,p.fromNew,q.fromNew],[[1021,1126],490.479,0]);
        assert(x.apart>900);
      }else{
        assert(!Object.hasOwn(p,'fromNew'));
        eq({...p,carried},q);
        transitions++;
      }
      continue;
    }
    eq([q.drop.step,q.drop.speed],[p.drop.step,p.drop.speed]);
    if(test==='closed'){
      eq(q.drop,p.drop);
      eq([q.jump,q.glance,q.back,q.samples.length,q.walk,q.turn,q.carried],[0,0,0,6,p.walk,p.turn,28]);
      assert(q.drop.speed>0);throws++;
      assert(p.jump>0);jumps.push(p.jump);
      for(const [j,[picture,model,sep]] of q.samples.entries()){
        eq([picture,model],[0,0]);points.push(sep);
        if(j===4&&!(hand==='right'&&lost==='pad')){
          assert(sep>0);turns.push(sep);
        }else eq(sep,0);
      }
    }else{
      eq(q.drop.speed,0);eq(q.carried,1);
      const {shift,...flight}=q.drop;
      if(lost==='grip'){
        eq([q.fromTracked,shift],[0,0]);assert(p.fromTracked>0);
        assert.notDeepEqual(p.drop.foot,q.drop.foot);direct++;
      }else{
        eq({...flight,shift:p.drop.shift},p.drop);
        if(test==='late'){
          assert(shift>0);eq(shift,q.fromTracked);
          recover.push([p.drop.shift,shift]);
        }
      }
      if(test==='open'){eq(shift,0);released.push(p.drop.shift);}
    }
  }
  eq([throws,points.length,turns.length,direct,released.length,recover.length,transitions],
     [24,144,21,12,24,18,6]);
  return {histories:rows.length,steps:rows.reduce((n,t)=>n+t.steps,0),carried:all,
    inputs:hash(rows.map(q=>[q.name,q.actions,q.hands,q.body])),throws,
    closed:points.length,jumpBefore:range(jumps),turns:turns.length,interpolation:range(turns),
    samePoint:released.length,before:range(released),moved:recover.length,
    fallback:range(recover.map(p=>p[0])),tracked:range(recover.map(p=>p[1])),
    direct,transitions,tins:[a.results.at(-1).fromNew,rows.at(-1).fromNew]};
}
function edges(a,b){
  eq([a.rev,b.rev,a.raw.length,a.paths.length,a.denied.length],[...rev,32,20,2]);
  eq(a.raw,b.raw);eq(b.paths.length,20);
  const shifted=[];
  for(const [i,p] of a.paths.entries()){
    const q=b.paths[i];
    for(const f of ['side','name','step','speed','from','readings'])eq(p[f],q[f],q.name+' / '+f);
    const pos=mm(p.launch,q.launch);
    if(['gap on release','opening before gap','stored swing'].includes(q.name)){
      assert(pos>0&&q.history!==p.history);
      shifted.push([q.side,q.name,num(q.speed),pos]);
    }else{
      eq(pos,0);
      eq({...p,history:q.history},q);
    }
    eq(q.sounds.length,1);
  }
  eq(shifted.length,6);
  eq(b.denied,a.denied.map(x=>({...x,seed:2})));
  for(const x of b.denied)eq([x.off,x.back,x.wait],[-1,-1,-1]);
  const {valid,floor,...rest}=b.invalid;
  eq({...a.invalid,valid,floor},b.invalid);assert.notDeepEqual(valid,a.invalid.valid);
  eq([valid,floor],[[10.31,.5,8.28],[10.31,0,8.28]]);
  return {input:a.raw.length,paths:a.paths.length,shifted,refused:b.denied,malformed:rest.rejected,normal:rest.normal};
}

export function paired(a,b,c,d,aGrid,bGrid,aEdge,bEdge){
  for(const [i,r] of [a,b,c,d].entries()){
    eq([r.kind,r.shared,r.summary.game,r.commands,r.card,r.version,r.requests],
      [kind[i],i%2===1,rev[i%2],tape(kind[i]).commands,a.card,a.version,{requests:121,distinct:120}]);
    eq(r.program,(i<2?a:c).program);eq(r.summary,i%2?b.summary:a.summary);
    assert(r.negative>=22);
    eq(r.images[0],(i<2?a:c).images[0]);
    eq([r.result.speed,r.result.drift,r.result.fall],[0,0,num(1000*rules.hand.gravity/hz**2)]);
  }
  assert.notEqual(a.summary.js,b.summary.js);assert.notEqual(a.program,c.program);
  const l=a.result,r=b.result,x=c.result,y=d.result;
  eq([l.steps,l.release,x.steps,x.release],[1226,1173,1155,1093]);
  const {atLoss,glance,recovery,farLoss,shift,...hold}=r;
  eq({...l,atLoss,glance,recovery,farLoss,shift},r);
  eq([atLoss,glance,recovery,farLoss],[0,0,0,0]);
  assert(l.atLoss>0&&l.farLoss>0&&shift>500&&l.shift<110);
  eq(b.checks.length,11);
  for(const q of b.checks){
    eq([q.picture,q.model],[0,0]);
    if(q.label==='turn')assert(q.separation>0);else eq(q.separation,0);
  }
  eq([x.steps,x.release,x.contact,x.cue],[y.steps,y.release,y.contact,y.cue]);
  assert(x.shift>52&&x.shift<53);eq(y.shift,0);assert.notDeepEqual(x.end,y.end);
  for(const [v,grid,edge] of [[x,aGrid,aEdge],[y,bGrid,bEdge]]){
    const m=grid.results.find(q=>q.name==='left/near/grip/open').drop;
    const n=edge.paths[0];eq(n.name,'gap on release');
    eq([m.step,m.land,n.step,n.contact],[v.release,v.contact,v.release,v.contact]);
    for(const [k,j] of [['foot','launch'],['first','first'],['end','end']]){
      eq(m[k].map(num),v[k]);eq(n[j].map(num),v[k]);
    }
  }
  return {held:[l,r],dropped:[x,y],grid:matrix(aGrid,bGrid),edge:edges(aEdge,bEdge)};
}

function controls(v){
  // Includes the observed hand or ray, pad buttons, grip visibility,
  // real throw speed/direction, feedback, reach, player and flashlight.
  return v.log.map(({body,carrier,top,item,intent,thrown,...rest})=>{
    if(!body)return {body,carrier,top,item,intent,thrown,...rest};
    const {held,position,...state}=body;
    const {held:source,carry,...actions}=intent;
    const {foot,carry:origin,...release}=thrown??{};
    return {...rest,state,actions,release:thrown?release:null};
  });
}
function pixels(x,y,n,e){
  let count=0;
  for(let j=0;j<n;j++)for(let k=0;k<n;k++){
    const i=((2*j+e)*n+k)*3;
    if(x[i]!==y[i]||x[i+1]!==y[i+1]||x[i+2]!==y[i+2])count++;
  }
  return count;
}
async function views(k,dirs,reports){
  const [a,b]=reports.map((r,j)=>{
    const t=readVisit(k,dirs[j],rev[j]),v=t.v;
    eq([t.visit,t.observations,v.summary,v.commands,v.program,v.shots.length,v.eye,v.card,v.version],
       [r.visit,r.observations,r.summary,r.commands,r.program,r.images.length,320,r.card,r.version]);
    return v;
  });
  eq(a.iwer,b.iwer);same(a.log.slice(0,125),b.log.slice(0,125));same(controls(a),controls(b));
  const held=k==='hold',eyes=[];
  same(a.beats.slice(0,73),b.beats.slice(0,73));
  if(held)same(a.log.slice(143),b.log.slice(143));
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i];
    eq([t.label,t.index,t.clock,t.step,t.frames[0].rig],[s.label,s.index,s.clock,s.step,s.frames[0].rig]);
    const get=async (shot,j)=>{
      const f=shot.frames[0];
      eq([shot.label,f.image.rgb,...f.gl.map(g=>g.hash)],reports[j].images[i]);
      return (await unpack(shot,file=>read(join(dirs[j],file)),a.eye))[0];
    };
    const x=await get(s,0),y=await get(t,1);
    const delta=[0,1].map(e=>pixels(x,y,a.eye,e));
    if(held?['raised','back','away','open'].includes(s.label):!i)eq(delta,[0,0]);
    if(held?['miss','lost'].includes(s.label):['four','floor'].includes(s.label))
      assert(delta.every(n=>n>0),s.label);
    eyes.push([s.label,s.step,...delta]);
  }
  return {eyes,controls:hash(controls(a))};
}
const reject=[
  t=>t[1].result.atLoss++,t=>t[3].result.shift++,t=>t[0].result.speed++,
  t=>t[2].card='different',t=>t[3].commands='',t=>t[1].program='',
  t=>t[1].images[0].pop(),t=>t[3].result.end[0]++,t=>t[1].checks[2].model++,
  t=>t[1].checks[0].picture++,t=>t[4].results[1].hands='',t=>t[4].results[2].body='',
  t=>t[5].results[0].samples[4][1]++,t=>t[5].results[1].drop.shift++,
  t=>t[5].results[1].actions='',t=>t[5].results.at(-1).fromNew++,
  t=>t[6].raw[7].vx++,t=>t[7].denied[0].seed=-1,t=>t[7].paths[4].speed++,
  t=>t[7].invalid.floor[1]++
];
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2,6),reports=process.argv.slice(6).map(receipt);
  eq(reports.length,8);
  const r=paired(...reports);
  for(const [i,f] of reject.entries()){
    const bad=structuredClone(reports);f(bad);assert.throws(()=>paired(...bad),undefined,'alteration '+i);
  }
  for(const i of [0,2])r[kind[i]]=await views(kind[i],dirs.slice(i,i+2),reports.slice(i,i+2));
  r.negative=reject.length;r.evidence=reports.map(hash);
  console.log(JSON.stringify(r));
  console.log('Shared pair',hash(r),'ACCEPT');
}
