// R585 | Run the real catch alignment on a rigid test object, not a
// simulated headset. The separate stereo traces test the drawn Statue.
// Run from the R585 game tree or its accompanying records commit.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {BODY_DT} from '../../src/core/time.js';

const eq=assert.deepEqual,rad=Math.PI/180;
const base='d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15';
const blob=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0'+s).digest('hex');
const game=read('src/game/game.js','utf8'),file='src/xr/index.js',now=read(file,'utf8');
const old=execFileSync('git',['show',base+':'+file],{encoding:'utf8'});
eq([blob(game),blob(old),blob(now)],['8955aee1a07cdf4a64d0796b5a5b68501aa24a39',
  '4f2a245a617a71d7a8cb5bd42696de5b777142a3','e539e338b0928f7b2881875bc233aeac474e1768']);
const rules=JSON.parse(read('config/rules.json')),c=rules.stage.catch;
const last=Math.round((c.turn+c.face)/BODY_DT),top=Math.ceil((c.turn/2+c.face*c.gutter)/BODY_DT);
eq([last,top],[84,50]);
function section(code,a,b){
  const start=code.indexOf(a),end=code.indexOf(b,start);
  assert(start>=0&&end>start);return code.slice(start,end);
}
const event=new Function('live','BODY_DT','"use strict";const secs=n=>n*BODY_DT,'+
  'phase="caught",names=["S","M","L"],body={state:{x:0,z:0}};let T,end;'+
  section(game,'  function lunge(s)','  const turn = (a, b, k)')+
  'return (who,from,step)=>{end={who,from};T=step;return caught()};')(rules,BODY_DT);
function alignment(script){
  const src=section(script,'const TAU = ','export function installXR')+
    section(script,'  const _m = new THREE.Matrix4()', '  // Holding the pace');
  const align=new Function('THREE','live','BODY_DT','"use strict";let caughtFrom,G,body,n;'+src+
    'return (view,player,frame,world,a)=>{caughtFrom=null;G=world;body=player;n=frame;'+
    'catchOnHead(view,a);return catchAim;};')(THREE,rules,BODY_DT);
  const root=new THREE.Group(),head=new THREE.Group();
  root.add(head);head.position.set(.02,1.19,.01);
  const rig={root,head},view=Object.freeze({pos:Object.freeze([0,1.62,0])});
  return (who,step,alpha,info,player)=>{
    root.position.set(.02,.91,-.51);root.rotation.set(.1,.6,0);root.scale.setScalar(1.4);
    const rigs=[];rigs[who]=rig;
    const focus=align(view,player,{caughtSteps:step},{creatures:{rigs},caught:()=>info},alpha);
    root.updateMatrix();
    return {focus,xyz:root.matrix.toArray()};
  };
}
const a=alignment(old),b=alignment(now);
const angles=[-60,-16,0,1,15,33,60],offsets=[-179,0,179],blends=[0,.25,.75];
const out={angles,offsets,blends,cases:0,unchanged:0,adjusted:0,finished:0,litPairs:0,cut:0};
for(const who of [0,1,2])for(const pitch of angles)for(const yaw of offsets)for(const side of [-1,1]){
  const player=Object.freeze({state:Object.freeze({head:Object.freeze({pitch:pitch*rad}),
    hx:0,eye:1.62,hz:0,look:yaw*rad})});
  let previous=null;
  for(let step=0;step<=last+1;step++){
    const info=Object.freeze(event(who,[0,.5*side],step));
    for(const alpha of blends){
      const args=[who,step,alpha,info,player],was=a(...args),next=b(...args);
      out.cases++;
      if((step+alpha)*BODY_DT>c.turn+c.face){
        eq(was,next);eq(next.focus,null);out.cut++;continue;
      }
      const x=was.focus,y=next.focus;
      eq(y.yaw,x.yaw);
      const apply=who===0&&pitch>0;
      if(!apply||step>=top||step+alpha===0){
        eq(next,was);out.unchanged++;
        if(apply&&step>=top)out.finished++;
      }else{
        assert(y.pitch>=0&&y.pitch<x.pitch);
        assert(Math.abs(y.pitch-pitch*rad*info.k**2)<1e-12);
        // The alignment rotates the original head about the same eye.
        const range=h=>Math.hypot(h[0],h[1]-1.62,h[2]);
        assert(Math.abs(range(y.head)-range(x.head))<1e-12);
        out.adjusted++;
      }
      if(apply&&!alpha){
        if(previous){
          assert(y.pitch>=previous.tilt);
          if(info.beam&&previous.lit){eq(y.pitch,previous.tilt);out.litPairs++;}
        }
        previous={lit:info.beam,tilt:y.pitch};
      }
    }
  }
}
eq(out.cases,out.unchanged+out.adjusted+out.cut);
assert(out.finished&&out.litPairs&&out.adjusted);
console.log('Rigid catch comparison',JSON.stringify(out));
