import * as T from 'three';
import { floorLit } from '../core/play.js';
import { mulberry32 } from '../core/random.js';
import { hardware } from './repair-hardware.js';
import { trackedSlide } from './sliding-handles.js';

const half = 1.6, eaves = 1.75, ridge = 2.6, crown = 2.37;
const brass = 0xbb8751, oak = 0x56372a, leather = 0x35221b;

// Only the west end. The triangular gable in armour.glb is a quad with
// two coincident corners at the ridge. A fixed gable hides the top of
// the Statue from the guard, so the split runs right up to the ridge.
function cutFront(g, h) {
  const p = g?.attributes?.position, indices = g?.index?.array;
  if (!p || !indices || g.groups.length) return false;
  const near = (a, b) => Math.abs(a - b) < .0001;
  const front = i => near(p.getX(i), h.x - half) &&
    (near(Math.abs(p.getZ(i) - h.z), half) && (near(p.getY(i), 0) || near(p.getY(i), eaves)) ||
      near(p.getZ(i), h.z) && near(p.getY(i), ridge));
  let wall = 0, peak = 0;
  const keep = [];
  for (let j = 0; j < indices.length; j += 3) {
    const a = indices[j], b = indices[j+1], c = indices[j+2];
    if (!(front(a) && front(b) && front(c))) keep.push(a,b,c);
    else if (Math.max(p.getY(a),p.getY(b),p.getY(c)) > eaves) peak++;
    else wall++;
  }
  if (wall !== 2 || peak !== 2) return false;
  g.setIndex(keep);
  return true;
}

function fittings(root) {
  const p = hardware(root), tie = hardware(root);
  const beam = (a, b, ink, radius, parts = p) => {
    const d = new T.Vector3(...b).sub(new T.Vector3(...a));
    const tube = new T.CylinderGeometry(radius, radius, d.length(), 9);
    tube.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0), d.normalize()));
    parts.add(tube, ink, ...a.map((v,i) => (v + b[i])/2));
  };
  for (const s of [-1,1]) {
    const z = half*s;
    // The poles meet the curtain track on the outside, with a second
    // pair of brass stays on the side walls for the inside hand.
    p.barrel(oak,-1.567,.88,z,.047,1.76,true);
    for (const y of [.09,.946,1.154,1.714]) p.barrel(brass,-1.567,y,z,.052,.047,true);
    for (const y of [1.256,1.384]) beam([-.315,y,z],[-.411,y,z],brass,.022);
    beam([-1.574,eaves,z],[-1.574,ridge,0],oak,.045);
    beam([-1.615,eaves,z],[-1.615,ridge,0],brass,.008);
    p.box(leather,-1.622,crown+.07,.17*s,.056,.23,.048);
    // Real, crossed cord through eyelets rather than the generic planks.
    for (let k = 0; k <= 6; k++) {
      const y = .21 + .295*k, edge = .122*s;
      tie.add(new T.TorusGeometry(.023,.006,5,12).rotateY(Math.PI/2),brass,-1.576,y,edge);
      if (k < 6) beam([-1.578,y,edge],[-1.578,y+.295,-edge],s < 0 ? 0xc59c62 : 0xe4c488,.011,tie);
    }
  }
  p.box(brass,-1.642,crown,0,.046,.211,.642);
  p.box(leather,-1.666,crown,0,.009,.188,.619);
  p.barrel(brass,-1.57,ridge,0,.051,.145,true);
  const frame = p.finish('Campaign tent · ridge and poles', { metalness: .25 });
  const laces = tie.finish('Campaign tent · crossed laces', { metalness: .08, roughness: .86 });
  for (const m of [frame,laces]) { floorLit(m.material); m.receiveShadow = true; }
  return laces;
}

// One piece of weathered drill, cut down the middle. The braid, stitched
// facing, crossed sabres and mud all gather with the moving mesh.
function drill() {
  if (!globalThis.document?.createElement) return null;
  const c = document.createElement('canvas'), w = c.width = 1024, h = c.height = 832;
  const g = c.getContext('2d'), rand = mulberry32(1212);
  const shade = g.createLinearGradient(0,0,0,h);
  for (const [at, ink] of [[0,'#675442'],[.28,'#b69e75'],[.63,'#a08863'],[.94,'#7a6547'],[1,'#44372c']])
    shade.addColorStop(at,ink);
  g.fillStyle = shade; g.fillRect(0,0,w,h);
  for (const side of [-1,1]) {
    g.save(); g.translate(w/2,0); g.scale(side,1);
    for (const x of [0,441]) {
      g.fillStyle = '#4a2922'; g.fillRect(x,0,55,h);
      g.fillStyle = '#c4965f';
      for (const d of [6,13,42]) g.fillRect(x+d,0,d === 13 ? 3 : 2,h);
      for (let y=0; y<h; y+=7) g.fillRect(x+50,y,1,4);
    }
    for (const x of [69,424]) {
      g.fillStyle = '#644031'; g.fillRect(x,0,5,h);
      g.fillStyle = '#d2b581'; g.fillRect(x+5,0,2,h);
    }
    g.fillStyle = '#452b23'; g.fillRect(0,743,512,31); g.fillRect(0,781,512,6);
    g.translate(249,388); g.strokeStyle = '#412d23'; g.fillStyle = '#412d23';
    g.lineWidth = 4;
    for (const r of [86,94]) { g.beginPath(); g.arc(0,0,r,0,Math.PI*2); g.stroke(); }
    for (const s of [-1,1]) {
      g.save(); g.scale(s,1); g.rotate(.74);
      g.beginPath(); g.moveTo(-5,57); g.lineTo(-6,-44); g.quadraticCurveTo(-6,-76,18,-92);
      g.quadraticCurveTo(6,-70,6,-42); g.lineTo(5,57); g.closePath(); g.fill();
      g.fillRect(-21,49,42,7); g.fillRect(-4,55,8,27); g.fillRect(-7,79,14,8);
      g.restore();
    }
    g.restore();
  }
  for (let i=0; i<125; i++) {
    const x=rand()*w, y=Math.sqrt(rand())*h, r=rand()*72+8;
    const stain = g.createRadialGradient(x,y,0,x,y,r);
    stain.addColorStop(0,'#341b1152'); stain.addColorStop(1,'#24150c00');
    g.fillStyle = stain; g.fillRect(x-r,y-r,2*r,2*r);
  }
  const pix = g.getImageData(0,0,w,h);
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const k = 4*(y*w+x), grain = 24*(rand()-.5) + ((x+y)%4 ? -2 : 6) + (y%3 ? -2 : 5);
    for (let i=0; i<3; i++) pix.data[k+i] += grain;
  }
  g.putImageData(pix,0,0);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4;
  return map;
}

function flaps(pose) {
  const pos = [], uv = [], tris = [], cols = 48, rows = 32;
  for (const s of [-1,1]) {
    const start = pos.length/3;
    for (let j=0; j<=rows; j++) {
      // Exact row at each eave. Narrow the panels up the roof slope,
      // never the floor outline or the headroom behind the flap.
      const y = j<=22 ? eaves*j/22 : eaves + (ridge-eaves)*(j-22)/10;
      const width = half*Math.min(1,(ridge-y)/(ridge-eaves));
      const gap = pose === 'pass' ? 1.05 : pose === 'peek' ?
        .018 + .763*T.MathUtils.smoothstep(y,.19,1.01) : -.003;
      const opening = Math.min(.87*width, gap);
      for (let i=0; i<=cols; i++) {
        const u = i/cols, z = opening + (width-opening)*u;
        const wave = 13*Math.PI*u + .58*Math.sin(8*u + s*2.8*y) + .36*y;
        const fold = Math.cos(wave) + .25*Math.sin(2*wave);
        const tucked = T.MathUtils.smoothstep(u,0,.12)*T.MathUtils.smoothstep(width,0,.68);
        const x = -1.542 + (.022 + .046*opening)*fold*tucked - .025*u**6;
        const hem = (1-y/ridge)**9 * (.019 + .012*fold + .004*Math.sin(9*u+s));
        pos.push(x,y+hem,s*z);
        uv.push(.5+s*u*width/(half*2),y/ridge);
        if (!i || !j) continue;
        const b = start+j*(cols+1)+i, a = b-cols-1;
        if (s > 0) tris.push(a-1,a,b, a-1,b,b-1);
        else tris.push(a-1,b,a, a-1,b-1,b);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(tris); g.computeVertexNormals();
  return g;
}

export function buildCampaignTent(group, plaster, h) {
  if (group.getObjectByName(h.name) || !cutFront(plaster,h)) return null;
  const root = new T.Group();
  root.name = h.name; root.position.set(h.x,0,h.z); group.add(root);
  const laces = fittings(root), g = flaps('shut'), poses = [flaps('pass'),flaps('peek')];
  for (const k of ['position','normal']) g.morphAttributes[k] = poses.map(p=>p.attributes[k]);
  const map = drill();
  const canvas = new T.Mesh(g, new T.MeshStandardMaterial({
    map, side: T.DoubleSide, roughness: .95, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .026,
  }));
  canvas.name = 'Campaign tent · split canvas';
  canvas.receiveShadow = canvas.castShadow = true;
  floorLit(canvas.material); root.add(canvas);
  return trackedSlide(root,h,canvas,half,crown,{ offset: 0, inset: .5, braces: laces, insideStay: .064 });
}
