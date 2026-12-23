// R642. Night owner’s seed-27 route, deliberately stripped of its planning
// actions. Only head, stick and controller packets can enter the player.
import assert from 'node:assert/strict';
import {Euler,Quaternion} from 'three';
import {pathTo,hz,rules,nav,map,hash} from './listener-walk.mjs';
import {tape} from './court-crate.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const D=map.doors.find(d=>d.code==='D20'),H=map.hides.find(h=>h.code==='H12'),N=map.noise.find(n=>n.code==='N15');
const initial=Math.atan2(map.start.x-D.x,map.start.y-D.y);
const q=(p,y)=>new Quaternion().setFromEuler(new Euler(p*rad,y*rad,0,'YXZ'));
export const seed=27,at=[8.5,24.8],modes=['knock','miss'],start=2430;
// the tent's cloth as src/xr/way.js edgeOf(h,'in') gives it for a 'soft' spot with the room's own grip on the middle line:
// rest at the grip, drawn to the left of one who faces the spot (north here), `way.pull` far. The real way.js reads the grip.
export const edge={code:'H12',rest:[13,1.05,28],way:[0,0,-1],need:XR.way.pull,grip:XR.way.grip,hold:XR.way.hold};
export function route(mode,go=start){
  const knock=mode==='knock';assert(modes.includes(mode));
  eq([H.kind,H.ex,H.ey,H.x,H.y,N.x,N.y,rules.hand.bump,XR.way.pull,XR.way.grip],['soft',12.5,28,14.6,28,10.7,24.3,.45,.2,.14]);
  const {send:emit,rows,timeline,labels,query}=tape(seed);
  const target=pathTo(at);
  let k=2;
  const n=62;emit(n,'north',{stick:initial/(n*XR.turn.smooth*rad/hz)});
  k+=n;
  function move(n,x,z,label='',pace='walk',y=0,p=0,beam=[-9,4],extra={}){
    assert(n>0&&Number.isInteger(n),label);
    const a=y*rad;
    const c=Math.cos(a),s=Math.sin(a);
    emit(n,label,{axes:[c*x-s*z,s*x+c*z],pitch:p,glance:y,beam:q(...beam),...extra});
    k+=n;
  }
  for(const [a,b,x,z] of target.moves)move(b-a,x,z);
  move(go-k-36,0,0,'wait');
  move(30,0,0,'lane','walk',-90,-8);                       // the head turns east, down the lane (the rig stays north)
  if(knock){move(3,0,-1,'nearer','walk',-90,-8);move(3,0,0,'set','walk',-90,-8);}else move(6,0,0,'set','walk',-90,-8);
  eq(k,go);
  move(1,1,0,'click','run',-90,-8,[-9,4],{click:true});    // stick forward, the click starts the run
  move(32,1,0,'closest','run',-90,-8);
  move(27,1,0,'past','run',-90,-8);
  const south=knock?49:48;
  move(south,0,1,'tentRow','run',-90,-8);                  // stick to the right: south, still looking east at the tent
  const stand=[at[0]+60*rules.player.run/hz,(knock?at[1]-nav.res:at[1])+south*rules.player.run/hz];
  assert(Math.hypot(stand[0]-H.ex,stand[1]-H.ey)<.06);
  const hand=[-.2,1.21,-.24];
  const grip=d=>[edge.rest[0]+edge.way[0]*d-stand[0],edge.rest[1],edge.rest[2]+edge.way[2]*d-stand[1]];
  const mix=(a,b,f)=>a.map((x,i)=>x+(b[i]-x)*f);
  const handAt=(n,label,pitch,grip,grab=false)=>move(n,0,0,label,'walk',-90,pitch,[-9,4],{grip,grab});
  for(let j=1;j<=6;j++)handAt(3,j===6?'readyGrip':'',-8-4*j,mix(hand,grip(0),j/6));
  // first: a short pull, let go under the threshold
  for(const mm of [0,20,40,60,80,100,120,140,160,180])handAt(1,({0:'take1',180:'short'})[mm]??'',-32,grip(mm/1000),true);
  handAt(1,'letShort',-32,grip(.18));
  for(let j=1;j<=6;j++)handAt(2,j===6?'again':'',-32,mix(grip(.18),grip(0),j/6));
  // second: the same pull, past the threshold
  for(const mm of [0,20,40,60,80,100,120,140,160,180,199,201])handAt(1,({0:'take2',199:'under',201:'pull'})[mm]??'',-32,grip(mm/1000),true);
  handAt(1,'let',-32,grip(.201));
  for(let j=1;j<=6;j++)handAt(4,'',-32*(1-j/6),mix(grip(.201),hand,j/6));
  move(60,0,0,'inside','walk',-90,0);
  move(25*hz,0,0,'safe','walk',-90,0);
  return {rows,timeline,labels,query,seed};
}

// Pin the original four pulls and the eight runs split at 50 seconds.
const unsplit={
  "knock201": "d51fb2b4c627ace11276aa03ce7a92a0c6abf6f37b46ccf5920c650f5e5f395c",
  "knock199": "35b508f9bc9ce50bc71380ba3be34aff02ca6453fcc14496a4795ec81aa60aab",
  "miss201": "0a8b16df5e7715f7334de4d7c942ca74863b78beb08a40aaad4ee442dcce09cc",
  "miss199": "cc51564e54a68ea82f97bbe037a233c9d217bf7124f82d23c7155025642149f3"
};
export const pins={
  "knock199": "9c3e473dcebdc90171d6e97342181bb3823d55dcb360e70724a2195f8bebe796",
  "knock199back": "25a864ca0a1f906b2d812662fa2a230ff413df2ecb12eeff3887eace899fa26f",
  "knock201": "4152d09c08ad2072775741b6cb18fffeb3e21b06ff9bd7e38b0f139bbff6b7d1",
  "knock201back": "97ea90f4b18237330883382b37b0c96838045a1491625aaa9049493e81b40bce",
  "miss199": "a13bb28ff9209bebb209930a4107c9341567ef54fee5fe83348cc42ebaf761b1",
  "miss199back": "cbbd501eef0bfc2bd2fe7351bbad8b4a69a38f9a3968007d4edef1aec478b36b",
  "miss201": "56b4cfc8b0d488f78dd56f9aba4ed183cf89587c590fe650292d3416b754d5ed",
  "miss201back": "636bd003e03652f4c403e30488c7926a6b250826a8d6c3c9ae08878c0af6a7b2"
};
export const routes=Object.keys(pins);
function input(mode,pull,move){
  const {rows:rr,timeline:tt,seed,query}=route(mode);
  const i=tt.findIndex(t=>t.label==='pull');
  if(pull===199)rr[i].left.pos[2]=rr[i-1].left.pos[2];
  eq(hash(rr),unsplit[mode+pull]);
  const rows=[],timeline=[];
  const emit=(q,k,label)=>{timeline.push({i:rows.length,k,label});rows.push(q);};
  for(const [j,row] of rr.entries()){
    const {k,label}=tt[j];
    if(k-row.n<3000&&k>3006){
      const prefix=3000-(k-row.n);
      assert(prefix>0&&row.n>prefix+6);
      const a=structuredClone(row),b=structuredClone(row),c=structuredClone(row);
      a.n=prefix;b.n=6;c.n=row.n-a.n-b.n;
      assert(b.left.axes[3]===0);
      if(move)b.left.axes[3]=1;
      emit(a,3000,'beforeStep');emit(b,3006,'afterStep');emit(c,k,label);
    }else emit(row,k,label);
  }
  eq(rows.length,rr.length+2);
  return {hand:'left',cover:'H12',query,seed,rows,timeline,commands:hash(rows)};
}

export function routeFor(key){
  assert(routes.includes(key));
  const [,lane,depth,back]=/^(knock|miss)(199|201)(back)?$/.exec(key);
  const p=input(lane,+depth,!!back);
  eq(p.commands,pins[key]);eq(p.rows.length,lane==='knock'?134:133);
  const hit=lane==='knock',enter=depth==='201',step=!!back,caught=hit&&!enter&&step;
  const labels=Object.fromEntries(p.timeline.filter(t=>t.label).map(t=>[t.label,t.k]));
  eq([labels.set,labels.short,labels.pull,labels.safe,labels.beforeStep,labels.afterStep],
    [2430,2566+Number(hit),2591+Number(hit),4176+Number(hit),3000,3006]);
  return {...p,mode:key,lane,hit,enter,step,caught,labels};
}
