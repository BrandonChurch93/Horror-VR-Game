import * as T from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';
import { trackedSlide } from './sliding-handles.js';

const brass = 0xc79350, gold = 0xe5b461, oak = 0x492a21;
const half = 1.1;

function cornice(root) {
  const p = hardware(root);
  p.box(oak, 0, 2.358, -.49, 2.38, .257, .115);
  p.box(0x763931, 0, 2.357, -.55, 2.31, .17, .009);
  for (const y of [2.25, 2.463]) p.box(brass, 0, y, -.551, 2.38, .016, .022);
  for (const s of [-1,1]) {
    for (let j = 0; j < 5; j++) {
      const x = s*(.415 + .149*j);
      p.add(new T.BoxGeometry(.044,.044,.01).rotateZ(Math.PI/4), gold, x, 2.357, -.558);
      p.barrel(oak,x,2.357,-.564,.012,.008);
    }
    const x = s*1.143;
    p.box(oak, x, 1.108, -.505, .114, 2.226, .089);
    for (const dx of [-.036,.036]) p.box(brass, x+dx, 1.108, -.55, .009, 2.226, .011);
    for (const y of [.094,1.05,2.153]) p.box(brass, x, y, -.505, .134, .042, .117);
  }
  const mesh = p.finish('Drawings alcove · brass cornice', { roughness: .48, metalness: .34 });
  floorLit(mesh.material);
  mesh.receiveShadow = true;
}

// Both edges gather on a single traverse. Deepen the folds as they
// bunch; the lower hems fall together again while the guard looks out.
// The lining is the reverse face, not another layer across the opening.
function pleats(pose) {
  const pos = [], col = [], ix = [];
  const seams = [.0,.008,.016,.027,.034,.05];
  for (let i=1; i<=54; i++) seams.push(.05+.95*i/54);
  const rows = [.0,.009,.015,.023,.032,.041,.055];
  for (let i=1; i<=21; i++) rows.push(.055+.945*i/21);
  for (const s of [-1,1]) {
    const start = pos.length/3;
    for (const [j,v] of rows.entries()) {
      const gather = T.MathUtils.smoothstep(v, .13, .53);
      const gap = pose === 'pass' ? .79 : pose === 'peek' ? .048 + .52*gather : .0;
      for (const [i,u] of seams.entries()) {
        const wave = u*12*Math.PI + .23*Math.sin(9*u+s*3*v) + .43*(1-v);
        const ridge = Math.cos(wave);
        const dz = (.026 + gap*.015) * (ridge + .18*Math.cos(2*wave+.3));
        const x = gap + (half-gap)*u;
        const y = .021 + 2.237*v + (.013 + .011*ridge)*(1-v)**5;
        pos.push(s*x, y, -.452 + dz + .006*Math.sin(v*4+u*7));
        const trim = i===1 || i===3 || j===2 || j===4;
        const tint = trim ? brass : u < .05 || v < .055 ? 0x5c1421 : 0x9b2537;
        const shade = (.76-.24*ridge) * (.96+.04*Math.sin(11*u+2*v));
        const c = new T.Color(tint).multiplyScalar(shade);
        col.push(c.r,c.g,c.b);
        if (!i || !j) continue;
        const b = start+j*seams.length+i, a = b-seams.length;
        if (s > 0) ix.push(a-1,b-1,b, a-1,b,a);
        else ix.push(a-1,b,b-1, a-1,a,b);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color', new T.Float32BufferAttribute(col,3));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}

export function buildGalleryCurtain(group, metal, h) {
  if (!metal?.attributes?.position || group.getObjectByName(h.name)) return null;
  const root = new T.Group();
  root.name = h.name;
  root.position.set(h.x, 0, h.z);
  group.add(root);
  cornice(root);
  const g = pleats('shut'), poses = [pleats('pass'),pleats('peek')];
  for (const key of ['position','normal']) g.morphAttributes[key] = poses.map(p => p.attributes[key]);
  const velvet = new T.Mesh(g, new T.MeshStandardMaterial({
    vertexColors: true, side: T.DoubleSide, roughness: .89, metalness: .04,
    emissive: 0xffffff, emissiveIntensity: .047,
  }));
  velvet.name = 'Drawings alcove · embroidered velvet';
  velvet.castShadow = velvet.receiveShadow = true;
  // Keep a little colour in the folds with the beam off. The seam and
  // thread are vertex colours, not a texture like the other cloth covers.
  velvet.material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb;');
  };
  velvet.material.customProgramCacheKey = () => 'gallery velvet';
  floorLit(velvet.material);
  root.add(velvet);
  const slide = trackedSlide(root, h, velvet, half, 2.357);
  // On a night with no curtain both rails and their grips come down
  // with the cloth. The game's CLOSED sign and timber boards stay up.
  return { ...slide, takeDown(gone) { root.visible = !gone; },
    state: () => ({ ...slide.state(), hung: root.visible }) };
}
