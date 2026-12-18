// Lead QA, NOT a drawing path. Project the actual stand-in vertices and
// the optional ring into two square, parallel IWER eyes. No room or lights.
// Called by xr-edge-read.mjs. The head stays level; the right stick turns it.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Group, PerspectiveCamera, Vector3 } from 'three';
import { BODY_DT, BODY_HZ } from '../../src/core/time.js';
import { buildCreatures } from '../../src/creatures/standins.js';
import { XR } from '../../src/xr/numbers.js';
import { makeBody } from '../../src/xr/body.js';
import { makeInput } from '../../src/xr/input.js';
import { makeVeil } from '../../src/xr/veil.js';

const json = p => JSON.parse(read(p));
const radians = Math.PI / 180, rounded = x => +x.toFixed(5);
const axes = new Vector3(0, 1, 0);
const close = (a, b) => assert(Math.abs(a-b) < 1e-6, a + ' vs ' + b);

// Measure the actual polygon, not a circle inscribed in a screenshot.
// Use only sufficient bounds: no assertion about partial coverage in between.
export function profile(tan) {
  const camera = new Group(), veil = makeVeil(camera), mesh = camera.getObjectByName('xr edge');
  assert(XR.edge.on);
  veil.frame({ dark:0, moving:true, dt:XR.edge.time, tanHalf:tan });
  assert(mesh.visible && mesh.material.opacity === 1 && mesh.material.depthTest === false);
  assert(mesh.material.transparent && mesh.material.vertexColors && !mesh.material.depthWrite);
  const { position:p, color:c } = mesh.geometry.attributes, n = p.count / 3;
  assert(Number.isInteger(n) && n > 3 && mesh.geometry.index.count === n * 12);
  const z = -mesh.position.z;
  assert(z > 0 && mesh.position.x === 0 && mesh.position.y === 0);
  close(mesh.scale.x, mesh.scale.y);
  const radii = [];
  for (let i = 0; i < 3; i++) {
    const lengths = [];
    for (let j = 0; j < n; j++) {
      const k = n*i+j, v = new Vector3().fromBufferAttribute(p, k);
      close(v.z, 0); close(v.x / v.length(), Math.cos(j * 2 * Math.PI / n));
      close(v.y / v.length(), Math.sin(j * 2 * Math.PI / n));
      assert.deepEqual([c.getX(k),c.getY(k),c.getZ(k),c.getW(k)], [0,0,0,i ? 1 : 0]);
      lengths.push(v.length() * mesh.scale.x / (z * tan));
    }
    radii.push([Math.min(...lengths) * Math.cos(Math.PI/n), Math.max(...lengths)]);
  }
  // A missing face or strip would invalidate the continuous opaque annulus.
  for (let i=0;i<2*n;i++) {
    const next=i%n===n-1?i+1-n:i+1;
    assert.deepEqual(Array.from(mesh.geometry.index.array.subarray(i*6,i*6+6)),
      [i,next,i+n,next,next+n,i+n]);
  }
  assert(radii[0][1] < radii[1][0] && radii[1][1] < radii[2][0]);
  return { z, clearInside:radii[0][0], blackFrom:radii[1][1], blackUntil:radii[2][0] };
}

// Bounds enclose even the interiors of the projected triangles when every
// vertex is in front of the eye. For an opaque finding require the closest
// point of the ENTIRE box to be beyond the outer edge of the soft band.
export function classify([l,t,r,b], center, ring, opacity) {
  assert([l,t,r,b,center,opacity].every(Number.isFinite) && l <= r && t <= b && opacity>=0 && opacity<=1);
  const dx = Math.max(0,l-center,center-r), dy = Math.max(0,t,-b);
  const near = Math.hypot(dx,dy);
  const far = Math.hypot(Math.max(Math.abs(l-center),Math.abs(r-center)), Math.max(Math.abs(t),Math.abs(b)));
  if (Math.max(-l,-t,r,b) >= 1) return 'clipped';
  if (opacity === 0 || far < ring.clearInside) return 'clear';
  if (opacity === 1 && near > ring.blackFrom && far < ring.blackUntil) return 'opaque';
  return 'undetermined';
}

function controller() {
  const input = makeInput();
  const pads = ['left','right'].map(handedness => ({ handedness, gamepad:{
    axes:[0,0,0,0], buttons:Array.from({length:6}, () => ({ pressed:false, value:0 }))
  } }));
  return (l, r, click=false) => {
    pads[0].gamepad.axes[3] = -l;
    pads[1].gamepad.axes[2] = r;
    Object.assign(pads[0].gamepad.buttons[3], { pressed:click, value:+click });
    return input.read({ inputSources:pads }, null, null, BODY_DT);
  };
}
function apply(veil, wish, tanHalf) {
  veil.frame({ dark:0, moving:wish.pace !== 'still' || wish.turn !== 0, tanHalf, dt:BODY_DT });
  assert.equal(veil.state.dark,0);
  return veil.state.edge;
}

// Independent coordinate check using Three's eye matrices. Verify that the
// analytical enclosure is that of the actual vertices, with both rotations
// and both eye offsets. A matrix check is not a rendered game picture.
function cameras(height,yaw,eyes,tan) {
  return eyes.map(x=>{
    const c=new PerspectiveCamera(2*Math.atan(tan)/radians,1,0.05,100);
    c.position.set(0,height,0);
    c.rotation.y=yaw;
    c.translateX(x);
    c.updateMatrixWorld(true);
    return c;
  });
}
function bounds(root, height, yaw, eyes, tan, ring, opacity, check) {
  const boxes = eyes.map(() => [Infinity,Infinity,-Infinity,-Infinity]);
  const p = new Vector3(), world=new Vector3(), ndc=new Vector3(); let count = 0;
  root.traverseVisible(mesh => {
    if (!mesh.isMesh) return;
    for (let k=0; k<mesh.geometry.attributes.position.count; k++) {
      mesh.getVertexPosition(k,world).applyMatrix4(mesh.matrixWorld);
      p.copy(world);
      p.y -= height; p.applyAxisAngle(axes,-yaw); count++;
      assert(-p.z > ring.z, 'Figure is not behind the plane of the ring');
      for (const [i,xEye] of eyes.entries()) {
        const a=boxes[i], x=(p.x-xEye)/(-p.z*tan), y=p.y/(-p.z*tan);
        if(check) {
          ndc.copy(world).project(check[i]);
          close(ndc.x,x); close(ndc.y,y);
          assert(ndc.z>-1 && ndc.z<1);
        }
        a[0]=Math.min(a[0],x); a[1]=Math.min(a[1],y); a[2]=Math.max(a[2],x); a[3]=Math.max(a[3],y);
      }
    }
  });
  assert(count > 0);
  const result = boxes.map((b,i) => classify(b,(eyes[0]-eyes[i])/(ring.z*tan),ring,opacity));
  return { count, result, boxes:boxes.map(box=>box.map(rounded)) };
}

// No agenda about comfort. The point is to isolate a switch and the two
// eyes, not to time an encounter, redraw the picture or test a human.
export function field(eyes,tan) {
  const map=json('data/map.json'), rules=json('config/rules.json');
  const opts={ grid:json('data/nav.json'), free:read('data/free.u8'), sight:read('data/sight.u8'),
    speeds:rules.player, share:rules.hand.crouch/rules.hand.eye };
  const saved={mode:XR.turn.mode,on:XR.edge.on,smooth:XR.turn.smooth};
  assert.equal(saved.mode,'smooth'); assert.equal(saved.on,false);
  const response=[], sweeps=[];
  try {
    const n=Math.ceil(XR.edge.time*BODY_HZ), half=(XR.stick.dead+XR.stick.walkAt)/2;
    for (const on of [false,true]) for (const [kind,l,r,click] of [
      ['still',0,0],['below',XR.stick.dead/2,XR.stick.dead/2],['sneak',half,0],
      ['walk',1,0],['run',1,0,true],['smooth',0,1],['snap',0,1],['snapRun',1,1,true]
    ]) {
      XR.edge.on=on; XR.turn.mode=kind.startsWith('snap')?'snap':'smooth';
      const stick=controller(), veil=makeVeil(new Group());
      apply(veil,stick(0,0),tan);
      let first, peak=0, last;
      for (let k=0;k<=n;k++) {
        const w=stick(l,r,click); first ??= [w.pace,w.turn,w.snaps];
        const val=apply(veil,w,tan); peak=Math.max(peak,val);
        if (k===n-1) last=val;
      }
      if (kind.startsWith('snap')) assert.deepEqual(first.slice(1),[0,1]);
      if (kind==='smooth') assert.deepEqual(first,['still',1,0]);
      if (l >= XR.stick.dead) assert.equal(first[0],click?'run':kind);
      const expected=Number(on && !['still','below','snap'].includes(kind));
      close(last,expected); assert.equal(peak,expected);
      for (let k=0;k<n;k++) apply(veil,stick(0,0),tan);
      close(veil.state.edge,0);
      response.push({on,kind,first,peak,rest:rounded(veil.state.edge)});
    }
    XR.turn.mode=saved.mode; XR.edge.on=true;
    const ring=profile(tan);
    // Also sample one notch faster: the held turn in the owner's PNG.
    const testSpeed=saved.smooth+XR.settings.smooth.step;
    assert(testSpeed<=XR.settings.smooth.max);
    for (const speed of [saved.smooth,testSpeed]) for (const distance of [3,6]) for (const sign of [-1,1]) {
      XR.turn.smooth=speed;
      const rig=makeBody(opts), c=buildCreatures(map,rules), stick=controller();
      rig.setHead(0,rules.hand.eye,0,0,0); rig.place(map.start.x,map.start.y,0);
      const standing=c.rigs.map(() => ({ awake:true,lit:false,mode:'patrol',x:0,z:-distance,vx:0,vz:0 }));
      const byFigure=c.rigs.map(({root}) => ({figure:root.name, both:[], one:[], clipped:[], samples:[]}));
      for (const on of [false,true]) {
        XR.edge.on=on; c.reset(); rig.place(map.start.x,map.start.y,0);
        const veil=makeVeil(new Group());
        for (let k=0;k<=Math.floor(45/(XR.turn.smooth*BODY_DT));k++) {
          const w=stick(0,k?sign:0); rig.idle(w,false);
          const b=rig.state, opacity=apply(veil,w,tan);
          close(b.dark,0); close(b.look,-sign*k*XR.turn.smooth*BODY_DT*radians);
          close(b.hx,map.start.x); close(b.hz,map.start.y); close(b.eye,rules.hand.eye);
          c.step(standing,null);
          c.rigs.forEach((_,i)=>c.face(i,0,1));
          c.place(standing); c.group.updateMatrixWorld(true);
          const check=on?cameras(b.eye,b.look,eyes,tan):null;
          c.rigs.forEach(({root},i)=>{
            const o=byFigure[i], a=bounds(root,b.eye,b.look,eyes,tan,ring,opacity,check);
            const deg=rounded(b.look/radians), clipped=a.result.includes('clipped');
            if (!on) {
              assert(a.result.every(v=>v==='clear'||v==='clipped'));
              o.samples.push({deg,boxes:a.boxes}); return;
            }
            assert.deepEqual(o.samples[k],{deg,boxes:a.boxes},'Turn or pose changed between settings');
            if (!k) assert.deepEqual(a.result,['clear','clear']);
            if (clipped) o.clipped.push(deg);
            else if (a.result.every(v=>v==='opaque')) {
              o.both.push(deg);
              o.firstBoth??={deg,...a};
            }
            else if (a.result.includes('opaque')) o.one.push([deg,a.result.indexOf('opaque')?'right':'left']);
            if (!clipped && a.result.includes('opaque') && !o.first) o.first={deg,...a};
          });
        }
      }
      for (const o of byFigure) { o.checked=o.samples.length; delete o.samples; }
      sweeps.push({speed,distance,turn:sign>0?'right':'left',byFigure});
    }
    return {eye:rules.hand.eye,dt:BODY_DT,defaultSpeed:saved.smooth,n,response,ring,sweeps};
  } finally { XR.turn.mode=saved.mode; XR.turn.smooth=saved.smooth; XR.edge.on=saved.on; }
}
