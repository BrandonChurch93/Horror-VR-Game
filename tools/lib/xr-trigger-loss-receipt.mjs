// R433. Compare actual H16 entries, not strings saying the test passed.
// Four folders: joined near, joined far, build controls, joined longer release.
// The first two include controls. A request while the guard is already
// moving into the diorama is not another entry.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {XR} from '../../src/xr/numbers.js';
import {BODY_DT} from '../../src/core/time.js';

const read=p=>JSON.parse(readFileSync(p));
const nav=read('data/nav.json'),spot=nav.hides.find(o=>o.code==='H16');
const {ex,ey,x,y,code}=spot,jar=nav.noise.findIndex(o=>o.code==='N3');
const pull=read('data/rooms.json').hall.own_things.find(o=>o.code===code).grip;
const near=(a,b)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-5,a+' != '+b);
const same=(a,b)=>{assert.equal(a.length,b.length);a.forEach((x,i)=>near(x,b[i]));};
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const inputs=process.argv.slice(2).map(dir=>read(join(dir,'report.json')));
assert.equal(inputs.length,4);
const groups=[['away','through','quiet'],['distant','far-through','stay','fresh'],['away','distant','through'],['through']];
const version=[
 ['04c2732204fb30b30603344ec98d0e173a8a7615','9048fc189d1a9f5b77da6712cba778f410a26488',
  '072fd3653ec8356efd59833fbf634408fd0d24c330439c0b468af0278d509b22'],
 ['6a037aabef11871ea5a539827eaef15d0c7fef80','a54876a42c32fb8689313579f80d0d90d491a5a1',
  '845a6893cab476fde317d05ef6fd2f4dce0dc72e3318a64f51a55df98402c61a']
];
function evidence(d,i){
  const paired=i!==2,two=i===3,names=groups[i].map(s=>'trigger-'+s);
  assert(d.complete&&!d.incomplete);
  assert.deepEqual([d.cases,d.rows.map(r=>r.name),d.mode,d.view],[names,names,'trace',{width:640,height:320}]);
  assert.deepEqual([d.seed,d.iwer,d.hand,d.light,d.dt,d.joined],[8,'2.9.2','left','right',BODY_DT,paired]);
  return d.rows.map((r,j)=>{
    const kind=groups[i][j],gone=!kind.endsWith('through'),far=['distant','far-through'].includes(kind);
    const down=kind!=='quiet',backDown=down&&kind!=='fresh',kept=paired||!gone;
    assert.deepEqual([d.rev,d.tree,r.served],version[Number(paired)]);
    assert(r.complete&&r.files===114&&!r.network.length&&!r.errors.length);
    assert.deepEqual([r.door.code,r.door.pos,r.door.pull],[code,[ex,ey],pull]);
    const pos=[ex-.15,1.22,ey-(far?.55:.30)];
    same(r.door.far,pos);
    const t=Object.fromEntries(r.log.map(p=>[p.label,p]));
    assert.equal(Object.keys(t).length,r.log.length);
    const {ready,take,diorama,between,interval,handle,wait,rest}=t;
    const press=t['press away'],first=t['first interval'];
    const fixed=['ready','take','diorama','press away','between','first interval','interval','handle','wait'];
    assert.deepEqual(r.log.slice(0,9).map(p=>p.label),fixed);
    assert.deepEqual(r.log.slice(0,9).map(p=>p.step),[22,23,26,27,27,28,32,33,51]);
    let n=0;
    for(const p of r.log){
      n+=p.delta;
      assert.deepEqual([p.step,p.body,p.asks,p.views,p.presenting,p.source,p.phase,p.light],
        [n,n,n,2,true,'VR sticks and hands','night','right']);
      assert(p.eyesApart>0&&p.cut>=0&&p.cut<=1);
      if(p.delta===0){assert.equal(p,between);assert.equal(p.command,null);}
      else{
        assert.deepEqual(p.command.move,[0,0]);assert.equal(p.command.grab,p===take);
        assert.equal(!!p.command.throw,!kept&&p===first);
      }
      assert.equal(p.holding,p===ready||!kept&&p.step>=28?-1:jar);
    }
    assert(ready.canTake&&!ready.closed&&take.closed);
    if(paired)assert.equal(take.command.want,jar);
    for(const p of [diorama,press,between]){
      same(p.place,[ex,ey]);same(p.grip,pos);
      assert.deepEqual([p.trigger,p.near,p.pulses,p.hidden,p.bodyPhase,p.handCount],
        [p!==diorama&&down,false,0,null,'free',2]);
      assert.equal(p.edge.code,code);assert(p.edge.open&&!p.edge.held);
      same(p.edge.handle,pull);assert(distance(p.grip,pull)>XR.way.grip);
      // This particular approach is east to west: the segment test
      // reduces to a difference in map z, not distance to the real pull.
      assert.equal(y,ey);assert(p.grip[0]>x&&p.grip[0]<ex);
      const gap=Math.abs(p.grip[2]-ey);
      assert.equal(gap<=XR.hand.reach,!far);
      if(far)assert.equal(p.nearFocus,null);
      else {assert.equal(p.nearFocus.kind,'hide');near(p.nearFocus.far,gap);}
    }
    assert(!press.command.use);
    for(const p of [first,interval]){
      assert.equal(p.handCount,gone?1:2);assert.equal(p.seen,!gone);
      assert.equal(p.trigger,!gone&&down);assert.equal(p.pulses,0);
      if(gone){assert.equal(p.grip,null);assert.equal(p.command.hand,null);}
      else same(p.grip,pos);
    }
    assert.equal(handle.handCount,2);assert.equal(handle.trigger,backDown);assert(handle.closed);
    same(handle.grip,kind==='stay'?pos:pull);
    assert.equal(interval.command.use,false);
    assert.equal(first.command.throw?.speed,!kept?0:undefined);
    assert.deepEqual([first.bodyPhase,first.ruleStep,interval.ruleStep],['free',2,3]);
    const pre=first.command.use;
    assert.equal(interval.gettingIn,pre);
    if(pre)assert(gone&&down&&!far&&!handle.near&&!handle.last);
    assert.equal(interval.bodyPhase,pre?'entering':'free');
    assert.equal(interval.hidden,null);
    assert.equal(handle.pulses,Number(!!handle.last));
    if(!pre){
      same(handle.grip,pull);assert(handle.near);assert.equal(handle.command.use,handle.pulses===1);
      if(handle.pulses){assert.equal(handle.last.code,code);assert.equal(handle.last.step,32);}
    }
    const atReturn=!pre&&handle.pulses===1;
    const early=pre||atReturn;
    assert.equal(wait.gettingIn,early);assert.equal(wait.bodyPhase,early?'entering':'free');
    assert.equal(wait.pulses,handle.pulses);
    let kindOfUse=pre?'no hand':atReturn?'on return':'unknown',when=pre?first.step:atReturn?handle.step:null;
    if(!early){
      assert(!wait.command.use&&wait.near);
      const up=t['released trigger'],again=t[kept?'fresh trigger':'fresh grip'];
      for(const p of two?[up,t['still released']]:[up]){
        assert(!p.trigger&&p.near&&!p.pulses&&!p.command.use&&!p.gettingIn);
        same(p.grip,pull);assert.equal(p.closed,kept);
      }
      assert.equal(up.step,52);
      assert.equal(again.step,two?54:53);assert.equal(again.trigger,kept);
      assert(again.near&&again.closed);same(again.grip,pull);
      assert.equal(again.command.use,again.pulses===1);
      if(again.pulses){
        assert.equal(again.last.code,code);assert.equal(again.last.step,again.step-1);
        kindOfUse=kept?'fresh trigger':'fresh grip';
      }else kindOfUse='missed';
      when=again.step;
    }
    assert.equal(rest.step,(early?51:when)+100);
    assert.deepEqual(r.log.slice(fixed.length).map(s=>s.label),[
      ...early?[]:['released trigger',...two?['still released']:[],kept?'fresh trigger':'fresh grip'],
      'inside','rest'
    ]);
    assert.equal(t.inside.step,rest.step-40);
    assert.equal(rest.pulses,Number(!pre&&kindOfUse!=='missed'));
    assert.equal(rest.hidden,kindOfUse==='missed'?null:code);
    assert.equal(rest.bodyPhase,rest.hidden?'hidden':'free');
    return {kind,kindOfUse,kept,when,prefix:r.log.slice(0,5),atDoor:handle.step};
  });
}
function verify(raw){
  const [a,b,c,d]=raw.map(evidence);
  // Hand pose, head, buttons, and world state up to the actual change.
  assert.deepEqual(a[0].prefix,a[1].prefix);assert.deepEqual(a[0].prefix,b[2].prefix);
  assert.deepEqual(a[0].prefix,b[3].prefix);assert.deepEqual(b[0].prefix,b[1].prefix);
  assert.deepEqual(a[1].prefix,d[0].prefix);
  for(const [i,y] of [[0,a[0]],[1,b[0]],[2,a[1]]]){
    for(const [k,p] of c[i].prefix.entries()){
      const q=y.prefix[k];
      for(const key of ['step','place','yaw','handCount','grip','closed','trigger','bodyPhase','edge','near','pulses'])
        assert.deepEqual(p[key],q[key],key);
    }
  }
  const rows=[...a,...b,...c,...d];
  assert.deepEqual(rows.map(t=>t.kindOfUse),[
    'no hand','missed','fresh trigger','on return','missed','no hand','no hand',
    'no hand','fresh grip','missed','fresh trigger'
  ]);
  return rows.map(({prefix,atDoor,...report})=>report);
}
const records=verify(inputs);
const corrupt=[
 d=>d[0].rows[0].log[5].command.use=false,
 d=>d[0].rows[1].log[8].gettingIn=true,
 d=>d[0].rows[2].log.at(-1).hidden=null,
 d=>d[1].rows[0].log[7].pulses=0,
 d=>d[1].rows[1].log[2].grip[2]+=.25,
  d=>d[1].rows[2].log[4].delta=1,
  d=>d[1].rows[2].log[7].grip=[...pull],
  d=>d[1].rows[3].log[7].trigger=true,
  d=>d[2].rows[0].log[5].holding=jar,
  d=>d[2].rows[1].log[5].command.throw.speed=.1,
 d=>d[3].rows[0].log.splice(10,1)
];
for(const change of corrupt){
  const bad=structuredClone(inputs);change(bad);assert.throws(()=>verify(bad));
}
console.log('R433 TIMINGS VERIFIED:',records.length,'histories,',corrupt.length,'mutations rejected.');
console.log(JSON.stringify(records));
