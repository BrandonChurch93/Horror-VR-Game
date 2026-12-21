// R499. Route the same two controller paths to the opposite physical
// hands at the key. Keep the same earlier cupboard, its handed exit,
// stick axes and clicks. Not a claim about comfort or a title-menu test.
// node tools/lib/case-key-layout.mjs before|after
import assert from 'node:assert/strict';
import {readOptions,XR} from '../../src/xr/numbers.js';
import {approach,original,fixture,wrist} from './case-key-hands.mjs';
import {route} from './egress-route.mjs';
import {stillPlan} from './egress-controls.mjs';
import {hash,per} from './listener-walk.mjs';

const eq=assert.deepEqual,[version,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['before','after'].includes(version));
const old=version==='before',prep=hash(approach);
const plain=route('sneak'),six=stillPlan(plain,5,true).tail;
const held=stillPlan(plain,5,false).tail;
const small=d=>Array.from({length:6},()=>wrist(5,d));
const take=[...small(0),wrist(per,0,false),...small(0),...small(9.75),...small(10.25),wrist(per,0,false)];
function mapHands(row,flip){
  const q=structuredClone(row);
  if(flip)for(const [dst,src] of [['right','left'],['left','right']]){
    for(const k of ['pos','rot'])q[dst][k]=[...row[src][k]];
    for(const i of [0,1,4])q[dst].buttons[i]=row[src].buttons[i];
    eq(q[dst].axes,row[dst].axes);
    eq(q[dst].buttons[3],row[dst].buttons[3]);
  }
  return q;
}
const out=[];
for(const light of ['right','left']){
  const flip=light==='left',side=flip?'right':'left';
  try{
    const data={};
    for(const [name,seq] of Object.entries({held,six,original,take})){
      readOptions('?xrlight=right');
      const f=await fixture(),pre=f.start();
      eq(pre.work,[115.75,116,116.25,116.5,116.75,117]);
      eq([pre.takes,pre.lets],[0,0]);
      // Swap while released, not while hidden. This is the actual
      // option reader and input routing, not a synthetic repair intent.
      readOptions('?xrlight='+light);eq(XR.hands.light,light);
      let active=0;
      const path=seq.map(row=>{
        const q=mapHands(row,flip);
        eq(q[side].buttons[1],row.left.buttons[1]);eq(q[light].buttons[1],0);
        const s=f.send(q);if(s.held)active++;
        return [s.k,s.t,s.held,s.work,s.done,s.key,s.turned];
      });
      assert(active>0);
      const {paid,fixed,degrees,work,takes,lets,inputs}=f.report();
      eq(takes,lets);
      if(name==='original')eq([takes,degrees,work,fixed],[1,90,3,[[7126,118.75,'J7']]]);
      if(name==='held'||name==='six'){
        eq(takes,name==='held'?1:6);
        const over=old&&name==='six';
        eq([degrees,paid.length,work,fixed],over?[90,6,3,[[7201,120,'J7']]]:[18,1,1.75,[]]);
      }
      if(name==='take'){
        const levels=[path[5],path[12],path[18],path[24]].map(q=>q[3]);
        eq(levels,old?[1.75,2,2,2.25]:[1.75,1.75,1.75,2]);
      }
      data[name]={paid,fixed,degrees,work,takes,lets,inputs,path:hash(path)};
    }
    out.push({light,side,data});
  }finally{
    readOptions('?xrlight=right');
    eq(hash(approach),prep);
  }
}
eq(out[0].data,out[1].data);
console.log('Glove sides',JSON.stringify({version,order:out.map(q=>q.side),signature:hash(out),tests:out[0].data}));
