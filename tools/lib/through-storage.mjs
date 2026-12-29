// Current controls for the seed 1180 recordings that predate the
// sliding Storage sheets and the gallery easel. Leave the original
// time base intact for the recorder, case and final escape.
import assert from 'node:assert/strict';
import { hash } from './listener-walk.mjs';
const f=Math.fround;
// Replace the two reaches at H4 with slide gestures. Keep the same 9
// walking samples during the reach and keep the left hand open until
// the guard has moved into place. No simulation or state assignments.
export function throughStorage(source, exit = true) {
  assert.equal(source.query.seed, 1180);
  assert.equal(hash(source.rows), source.commands);
  const rows=[],timeline=[],idx={};
  const {labels}=source;
  const last=labels['H4-take'], before=labels['H4-look6'];
  const reach=source.rows[source.timeline.find(x=>x.label==='H4-extend6').i];
  assert(last > before && reach && labels['H4-lift6'] > last);
  const home=source.rows[0].left.pos;
  const sample=(orig,n,label,k)=>{
    timeline.push({i:rows.length,label,k});
    if(label) idx[label]=rows.length;
    idx['t'+k]=rows.length;
    rows.push({...orig,n});
  };
  const slide=(q,where,k,dist,hold,n,label)=>{
    const r=structuredClone(q);
    r.left.pos[0]=f(r.left.pos[0]-dist);
    r.left.buttons[1]=Number(hold);
    sample(r,n,'sheets-'+where+'-'+label,k);
  };
  for(const {i,label,k} of source.timeline) {
    const orig=source.rows[i], r=structuredClone(orig);
    if(k>before && k<=last){
      if(k!==last)continue;
      let at=before;
      const put=(t,n,move)=>{
        const a=structuredClone(reach);
        a.left.axes[2]=move?f(.55):0;
        a.left.pos=home.map((v,j)=>f(v+(reach.left.pos[j]-v)*t));
        at+=n; sample(a,n,'sheets-reach-'+at,at);
      };
      put(.2,5,true); put(.4,4,true); put(.6,4,false);put(.8,4,false);put(1,4,false);
      slide(reach,'in',++at,0,true,1,'grip');
      for(const [n,d,tag] of [[4,.043,'first'],[5,.099,'half'],[5,.155,'part'],[4,.209,'open']]) {
        at+=n;slide(reach,'in',at,d,true,n,tag);
      }
      if(at<last)slide(reach,'in',last,.21,true,last-at,'hold');
      assert(at<=last);
    }else if(k>last&&k<=labels['H4-lift6']){
      const j=Number(label.match(/lift(\d)/)?.[1]||0);
      r.left.pos[0]=f(r.left.pos[0]-.21*(1-j/6));sample(r,r.n,label,k);
    }else if(exit&&k===labels['H4-out-lower']){
      sample(r,r.n-13,label,k-13);
    }else if(exit&&k>labels['H4-out-lower']&&k<=labels['H4-out-squeeze']){
      sample(r,r.n,label,k-13);
    }else if(exit&&label==='H4-out-grasp'){
      let at=k-18;
      for(const [n,d,tag] of [[5,.042,'first'],[5,.093,'half'],[5,.155,'open'],[3,.155,'hold']]){
        at+=n;slide(r,'out',at,d,true,n,tag);
      }
    }else if(exit&&k>=labels['H4-out-release']&&k<=labels['H4-out-return6']){
      const j=Math.ceil((k-labels['H4-out-release'])/5);
      slide(r,'out',k,.155*(1-j/6),false,r.n,'release'+k);
    }else if(exit&&k>39115&&k<=39763){
      if(k!==39763)continue;
      // Follow the easel's south side, then the west of the first wall.
      const forward=source.rows[source.timeline.find(t=>t.k===39115).i];
      const strafe=source.rows[source.timeline.find(t=>t.k===39211).i];
      let at=39115;
      for(const [q,d,desc] of [[forward,150,'pass-easel'],[strafe,96,'turn-past-easel'],[forward,402,'J7-gallery-end']]){
        const end=at+d;
        while(at<end){
          const n=Math.min(end-at,60); at+=n; sample(q,n,at===end?desc:'',at);
        }
      }
      assert.equal(at,k);
    }else sample(r,r.n,label,k);
  }
  for(let i=2;i<rows.length;i++)assert.equal(timeline[i-1].k+rows[i].n,timeline[i].k,'step '+i);
  const steps=Object.fromEntries(timeline.filter(t=>t.label).map(t=>[t.label,t.k]));
  return {...source,idx,rows,timeline,labels:steps,commands:hash(rows)};
}
