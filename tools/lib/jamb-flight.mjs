// R779. Reconstruct each throw from the reported velocity. Read back
// poses of the unbroken instance and every vertex of the fragments.
import assert from 'node:assert/strict';
import {Vector3,Matrix4,Box3} from 'three';
import {hash,hz,rules,world,nav} from './listener-walk.mjs';
import {checks,near} from './jamb-proof.mjs';
const eq=assert.deepStrictEqual,V=(...a)=>new Vector3(...a),round=x=>+x.toFixed(6);
const inst=(scene,broken)=>{
  const mesh=scene.getObjectByName('copies: mugs'+(broken?'_broken':'')+' crock');
  eq([mesh.isInstancedMesh,mesh.visible,mesh.count],[true,true,1]);
  const mat=new Matrix4();mesh.getMatrixAt(0,mat);mat.premultiply(mesh.matrixWorld);
  assert(Math.abs(mat.determinant()-1)<1e-6);
  return {mesh,mat,at:V().setFromMatrixPosition(mat)};
};
export function watchFlight(p,shape,history,stock){
  const {marks:m,hand,spec}=p,proof=checks(shape,stock,p.key),poses=[],grips=[];
  let launch,v,previous,draw,floor,chips,stop=null;
  function watch(ctx){
    const {k,elapsed,state:s,api,scene,game,row}=ctx;
    if(elapsed||k<m.offer||floor)return;
    const b=game.body.state,o=game.body.makers[30],pos=V(o.x,o.y,o.z);
    const whole=api.copyAt('N31'),pieces=api.copyAt('N31/broken');
    eq([o.code,o.takes,game.things.as(30),whole.shown,pieces.shown],['N31','mugs','copy',!o.broken,o.broken]);
    if(k<=m.release){
      const hold=k>m.offer&&k<m.release;
      eq([row[hand].buttons[1],s.wish.grab,s.game.holding,s.settings.light],
        [+hold,hold,hold?30:-1,hand==='left'?'right':'left']);
      if(k===m.offer)eq([b.offer,b.holding,whole.at],[30,-1,[25.1,.9,39.5]]);
      if(hold){
        eq([b.holding,o.moved,o.air,game.things.hand().carries],[30,true,false,'N31']);
        if([m.grab,m.lift,m.swing,m.release-1].includes(k)){
          near(V(...s.hands.heldAt),V(...b.hand),1e-6);grips.push([k,...s.hands.heldAt]);
        }
      }
      if(k<m.release)return;
      const {thing,dir,speed,foot}=s.thrown;
      eq([thing,b.held,b.holding],[30,foot,-1]);assert(speed<rules.hand.throwMax);
      v=V(...dir).normalize().multiplyScalar(speed);
      near(v,V(spec.vx,spec.vy,spec.vz),3e-6);
      launch={from:foot,velocity:v.toArray(),speed};
      previous=V(...foot);draw=previous.clone();
    }
    eq(k,m.release+poses.length);if(!stock)eq(history.stepped.at(-1),k);
    v.y-=rules.hand.gravity/hz;
    const expected=previous.clone().addScaledVector(v,1/hz);
    const events=history.events.filter(e=>e.k===k);
    const cell=Math.floor(expected.z/nav.res)*nav.NX+Math.floor(expected.x/nav.res);
    if(!events.length&&world.sight[cell]){
      // A missed stock collision can leave the centre embedded when
      // the next 10 cm grid cell finally stops it. Never fix this up.
      stop??=k;v.x=v.z=0;expected.x=previous.x;expected.z=previous.z;
    }
    let a=previous,dt=1/hz;
    for(const e of events){
      eq([o.air,o.broken],[true,false]);assert(e.t>0&&e.t<1);
      assert(Math.abs(dt-e.remaining)<1e-12);
      near(a,V(...e.from));near(v,V(...e.v));near(expected,V(...e.proposed));
      a=a.clone().lerp(expected,e.t);near(a,V(...e.at));
      dt*=1-e.t;v=V(...e.bounce);expected.copy(a).addScaledVector(v,dt);
    }
    eq([o.air,o.broken],[expected.y>0,expected.y<=0]);
    expected.y=Math.max(0,expected.y);near(expected,pos);
    const {mesh,mat,at}=inst(scene,o.broken);
    near(at,pos,3e-6);eq((o.broken?pieces:whole).at,pos.toArray());
    if(o.air){
      eq(mat.clone().setPosition(0,0,0).toArray(),shape.rot.toArray());
      proof.check(k,previous,pos,events,draw,at);
    }else{
      eq([o.y,game.things.drawn(30),game.things.pieces(30)],[0,'broken',{as:'shape',at:pos.toArray()}]);
      const points=mesh.geometry.attributes.position,box=new Box3();
      for(let j=0;j<points.count;j++)box.expandByPoint(V().fromBufferAttribute(points,j).applyMatrix4(mat));
      eq(points.count,1008);assert(Math.abs(box.min.y)<.0001&&Math.abs(box.max.y-.04)<.0001);
      assert(previous.y+shape.extent.max.y<.5);
      if(!stock){
        // Only the floor is allowed to break it. Include the final
        // swept interval and the full bounds of the broken instance.
        assert(!shape.test(previous,pos),'plaster at the break');
        assert(!shape.wall.some(t=>box.intersectsTriangle(t.tri)),'pieces in the doorway');
      }
      chips={vertices:points.count,bounds:[...box.min.toArray(),...box.max.toArray()].map(round)};
      floor=[k,...pos.toArray()].map(round);
    }
    poses.push([k,...pos.toArray(),...at.toArray(),o.broken]);
    draw=at;previous=pos;
  }
  function finish(){
    assert(floor&&launch&&chips);eq(grips.length,4);
    if(stock)eq(history.stepped,[]);
    else eq(history.stepped,poses.map(a=>a[0]));
    const contacts=history.events;
    return {release:m.release,...launch,floor,chips,steps:poses.length,grip:hash(grips),stop,
      contacts,proof:proof.finish(contacts),path:hash(poses)};
  }
  return {watch,finish};
}
